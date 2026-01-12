import { socket } from "../../socket";
import styled from "styled-components";
import Send from "../../assets/Send.png";
import { useSelector } from "react-redux";
import ReadIcon from "../../assets/Readed.png";
import type { RootState } from "../../store/store";
import ProfileImage from "../../assets/Doctor1.png";
import { useEffect, useRef, useState } from "react";
import HeaderContainer from "../HeaderContainer/HeaderContainer";
import { Logo, LogoName } from "../DeclarativePage/DeclarativePage";

interface User {
  id: number;
  firstName: string;
  lastMessage: string;
  lastName: string;
  middleName: string;
  unreadCount?: number;
}

export interface ChatUser {
  id: number;
  firstName: string;
  lastName: string;
  middleName: string;
}

export interface ChatMessage {
  id: number;
  content: string;
  read: boolean;
  createdAt: string;
  sender: ChatUser;
  receiver: ChatUser;
}

const API_URL = import.meta.env.VITE_API_URL;

const DelcarativeChat = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [onlineUsers, setOnlineUsers] = useState<number[]>([]);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const user = useSelector((state: RootState) => state.auth.user);
  const currentUserId = user?.id;

  useEffect(() => {
    if (!currentUserId) return;
    socket.connect();
    socket.emit("user:online", currentUserId);

    return () => {
      socket.disconnect();
    };
  }, [currentUserId]);

  useEffect(() => {
    if (!currentUserId) return;

    fetch(`${API_URL}/messages/user/${currentUserId}`)
      .then((res) => res.json())
      .then((data: User[]) => {
        const updatedData = data.map((user) => ({
          ...user,
          unreadCount: user.unreadCount || 0,
        }));
        setUsers(updatedData);
      });
  }, [currentUserId]);

  useEffect(() => {
    if (!selectedUser || !currentUserId) return;

    fetch(`${API_URL}/messages/chat/${currentUserId}/${selectedUser.id}`)
      .then((res) => res.json())
      .then((data) => setMessages(data));

    socket.emit("message:read", {
      senderId: selectedUser.id,
      receiverId: currentUserId,
    });
  }, [selectedUser, currentUserId]);

  useEffect(() => {
    socket.on("message:new", (message: ChatMessage) => {
      setMessages((prev) => [...prev, message]);

      setUsers((prevUsers) => {
        const userIndex = prevUsers.findIndex(
          (u) => u.id === message.sender.id || u.id === message.receiver.id
        );

        const fromOther = message.sender.id !== currentUserId;

        if (userIndex > -1) {
          const updatedUsers = [...prevUsers];
          updatedUsers[userIndex] = {
            ...updatedUsers[userIndex],
            lastMessage: message.content,
            unreadCount: fromOther
              ? (updatedUsers[userIndex].unreadCount || 0) + 1
              : updatedUsers[userIndex].unreadCount || 0,
          };
          return updatedUsers;
        } else if (fromOther) {
          return [
            ...prevUsers,
            {
              id: message.sender.id,
              firstName: message.sender.firstName,
              lastName: message.sender.lastName,
              middleName: message.sender.middleName,
              lastMessage: message.content,
              unreadCount: 1,
            },
          ];
        }
        return prevUsers;
      });
    });

    socket.on("message:read", (data: { receiverId: number }) => {
      setMessages((prev) =>
        prev.map((msg) =>
          msg.sender.id === currentUserId && msg.receiver.id === data.receiverId
            ? { ...msg, read: true }
            : msg
        )
      );

      setUsers((prevUsers) =>
        prevUsers.map((u) =>
          u.id === data.receiverId ? { ...u, unreadCount: 0 } : u
        )
      );
    });

    return () => {
      socket.off("message:new");
      socket.off("message:read");
    };
  }, [currentUserId]);

  useEffect(() => {
    socket.on("users:online", (users: number[]) => {
      setOnlineUsers(users);
    });

    return () => {
      socket.off("users:online");
    };
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages]);

  const sendMessage = () => {
    if (!input.trim() || !selectedUser || !currentUserId) return;

    socket.emit("message:send", {
      senderId: currentUserId,
      receiverId: selectedUser.id,
      content: input,
    });

    setInput("");
  };

  return (
    <Container>
      <HeaderContainer />

      <Content>
        <MainContent>
          <Wrapper>
            <Chat>
              {selectedUser ? (
                <>
                  <PersonWrapper>
                    <Image src={ProfileImage} />
                    <InfoWrapper>
                      <Name>
                        {selectedUser.lastName +
                          " " +
                          selectedUser.firstName +
                          " " +
                          selectedUser.middleName}
                      </Name>
                      <OnlineStatus>
                        <IconStatus
                          style={{
                            backgroundColor: onlineUsers.includes(
                              selectedUser.id
                            )
                              ? "#3d9991"
                              : "#ccc",
                          }}
                        />
                        {onlineUsers.includes(selectedUser.id)
                          ? "Онлайн"
                          : "Офлайн"}
                      </OnlineStatus>
                    </InfoWrapper>
                  </PersonWrapper>

                  <MainChat ref={scrollRef}>
                    {messages.map((msg) => {
                      const fromMe = msg.sender.id === currentUserId;
                      return (
                        <MessageWrapper key={msg.id} $fromMe={fromMe}>
                          <MessageBubble $fromMe={fromMe}>
                            {msg.content}
                            {msg.sender.id === currentUserId && (
                              <ReadStatus>
                                <StatusIcon
                                  $read={msg.read}
                                  src={ReadIcon}
                                  alt="status"
                                />
                              </ReadStatus>
                            )}
                          </MessageBubble>
                          <Time $fromMe={fromMe}>
                            {new Date(msg.createdAt).toLocaleTimeString([], {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </Time>
                        </MessageWrapper>
                      );
                    })}
                  </MainChat>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      sendMessage();
                    }}
                  >
                    <InputContainer>
                      <Input
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Повідомлення..."
                      />
                      <SendButton type="submit">
                        <SendIcon src={Send} />
                        <div></div>
                      </SendButton>
                    </InputContainer>
                  </form>
                </>
              ) : (
                <EmptyChat>Виберіть користувача для чату</EmptyChat>
              )}
            </Chat>

            <Messages>
              <HeadingContainer>
                <Heading>Повідомлення</Heading>
              </HeadingContainer>
              <Chats>
                {users.map((user) => (
                  <UserCard
                    key={user.id}
                    selected={selectedUser?.id === user.id}
                    onClick={() => {
                      setSelectedUser(user);
                      // Скидаємо unreadCount при відкритті чату
                      setUsers((prev) =>
                        prev.map((u) =>
                          u.id === user.id ? { ...u, unreadCount: 0 } : u
                        )
                      );
                    }}
                  >
                    <Image src={ProfileImage} />
                    <User>
                      <Name>{user.firstName + " " + user.lastName}</Name>
                      <Message>{user.lastMessage}</Message>
                    </User>
                    {user.unreadCount! > 0 && (
                      <UnreadBadge>{user.unreadCount}</UnreadBadge>
                    )}
                  </UserCard>
                ))}
              </Chats>
            </Messages>
          </Wrapper>
        </MainContent>

        <FooterContainer>
          <SideContainer>
            <Logo></Logo>
            <LogoName>Обрій</LogoName>
          </SideContainer>
          <Rules>Obriy. Усі права захищені © 2026</Rules>
          <Policy>Політика конфіденційності</Policy>
        </FooterContainer>
      </Content>
    </Container>
  );
};

export default DelcarativeChat;

const UnreadBadge = styled.div`
  background-color: #3d9991;
  font-family: Jost;
  color: #fff;
  font-size: 12px;
  font-weight: 600;
  border-radius: 12px;
  width: 25px;
  height: 25px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding-right: 1px;
`;

const ReadStatus = styled.span`
  margin-left: 6px;
  display: inline-flex;
  align-items: center;
`;

const StatusIcon = styled.img<{ $read?: boolean }>`
  width: 16px;
  height: 16px;
  filter: ${({ $read }) => ($read ? "grayscale(0%)" : "grayscale(100%)")};
  opacity: ${({ $read }) => ($read ? 1 : 0.5)};
`;

const MessageWrapper = styled.div<{ $fromMe?: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: ${({ $fromMe }) => ($fromMe ? "flex-end" : "flex-start")};
  margin-bottom: 8px;
`;

const MessageBubble = styled.div<{ $fromMe?: boolean }>`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  background-color: ${({ $fromMe }) => ($fromMe ? "#DEEEEC" : "#fff")};
  font-family: Jost;
  padding: 10px 14px;
  border-radius: 16px;
  max-width: 70%;
  position: relative;
  word-break: break-word;
`;

const Time = styled.div<{ $fromMe?: boolean }>`
  font-family: Jost;
  font-weight: 400;
  font-size: 12px;
  color: #898989;
  margin-top: 2px;
  align-self: ${({ $fromMe }) => ($fromMe ? "flex-end" : "flex-start")};
`;

const SendButton = styled.button`
  position: absolute;
  right: 20px;
  top: 50%;
  transform: translateY(-50%);
  width: 45px;
  height: 45px;
  border-radius: 10px;
  border: none;
  cursor: pointer;
  background: radial-gradient(
    166.8% 169.23% at 48.86% 99.06%,
    #17b8bb 0%,
    #113d39 100%
  );

  display: flex;
  align-items: center;
  justify-content: center;
`;

const InputContainer = styled.div`
  position: relative;
  display: flex;
  padding: 10px;
  background-color: #f8f8f8;
`;

const Input = styled.input`
  height: 65px;
  flex: 1;
  padding: 0 60px 0 15px;
  font-size: 16px;
  border-radius: 16px;
  background-color: #fff;
  border: 1px solid #e6e6e6;

  &:focus {
    border: none;
    outline: none;
  }
`;

const SendIcon = styled.img`
  width: 23.5px;
  height: 20px;
`;

const User = styled.div`
  display: flex;
  flex-direction: column;
  font-family: Jost;
`;

const Message = styled.div``;

const UserCard = styled.div<{ selected?: boolean }>`
  display: flex;
  align-items: center;

  padding: 10px;
  width: 100%;
  height: 96px;
  border-radius: 18px;
  gap: 10px;
  cursor: pointer;
  background-color: #fff;
  &:hover {
    background-color: #f0f0f0;
  }
`;

const Chats = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-left: 10px;
  padding-right: 10px;
  gap: 8px;
  padding-top: 15px;
  background-color: #f8f8f8;
  border-bottom-right-radius: 15px;
`;

const MainChat = styled.div`
  display: flex;
  flex-direction: column;
  padding: 20px;
  flex: 1;
  background-color: #f8f8f8;
  border-right: 1px solid #e6e6e6;
  overflow-y: auto;
  scrollbar-width: thin;
  scrollbar-color: #3d9991 #e6e6e6;
`;

const EmptyChat = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 24px;
  font-family: Jost;
  flex: 1;
  background-color: #f8f8f8;
  border-bottom-left-radius: 15px;
  border-right: 1px solid #e6e6e6;
`;

const HeadingContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  padding-left: 30px;
  height: 80px;
  border-bottom: 1px solid #e6e6e6;
`;

const Heading = styled.h2`
  font-family: Jost;
  font-weight: 700;
  font-style: Bold;
  font-size: 20px;
`;

const IconStatus = styled.div`
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background-color: #3d9991;
`;

const OnlineStatus = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 20px;
`;

const InfoWrapper = styled.div`
  display: flex;
  flex-direction: column;
  font-family: Jost;
`;

const Image = styled.img`
  width: 52px;
  height: 54px;
  border-radius: 64px;
`;

const PersonWrapper = styled.div`
  display: flex;
  align-items: center;
  padding-left: 30px;
  height: 80px;
  gap: 20px;
  border-right: 1px solid #e6e6e6;
  border-bottom: 1px solid #e6e6e6;
`;

const Messages = styled.div`
  width: 35%;
  display: flex;
  flex-direction: column;
`;

const Wrapper = styled.div`
  border: 1px solid #e6e6e6;
  border-radius: 15px;
  width: 100%;
  height: calc(100vh - 330px);
  display: flex;
  margin-bottom: 20px;
`;

const Chat = styled.div`
  width: 65%;
  display: flex;
  flex-direction: column;
  flex: 1;
`;

const Policy = styled.p`
  font-family: Jost;
  font-weight: 400;
  font-size: 20px;
  color: #fff;
`;

const Rules = styled.p`
  font-family: Jost;
  font-weight: 400;
  font-size: 16px;
  color: #fff;
`;

const SideContainer = styled.div`
  display: flex;
  gap: 30px;
`;

const FooterContainer = styled.div`
  width: 100%;
  height: 87px;
  border-radius: 21px;
  background: radial-gradient(
    100% 719.73% at 50% 100%,
    #17b8bb 0%,
    #113d39 60%
  );
  display: flex;
  justify-content: space-around;
  align-items: center;
`;

const MainContent = styled.div`
  flex: 1;
  border-radius: 21px;
  margin-bottom: 20px;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
`;

const Content = styled.div`
  padding: 20px;
  display: flex;
  flex-direction: column;
  flex: 1;
`;

const Name = styled.p`
  font-family: Jost;
  font-weight: 400;
  font-size: 20px;
`;

const Container = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  flex: 1;
  border-radius: 36px;
  background-color: #fff;
`;

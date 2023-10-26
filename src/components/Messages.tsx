"use client";

import { pusherClient } from "@/lib/pusher";
import { cn, toPusherKey } from "@/lib/utils";
import { Message } from "@/lib/validations/message";
import { format } from "date-fns";
import { Copy, Edit, Edit2, EyeOff, GripHorizontal, Trash } from "lucide-react";
import Image from "next/image";
import { FC, useEffect, useRef, useState } from "react";

interface MessagesProps {
  initialMessages: Message[];
  sessionId: string;
  chatId: string;
  sessionImg: string | null | undefined;
  chatPartner: User;
}

const Messages: FC<MessagesProps> = ({
  initialMessages,
  sessionId,
  chatId,
  chatPartner,
  sessionImg,
}) => {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [visibleMenu, setVisibleMenu] = useState<String[]>([]);
  console.log(visibleMenu);

  useEffect(() => {
    pusherClient.subscribe(toPusherKey(`chat:${chatId}`));

    const messageHandler = (message: Message) => {
      setMessages((prev) => [message, ...prev]);
    };

    pusherClient.bind("incoming-message", messageHandler);

    return () => {
      pusherClient.unsubscribe(toPusherKey(`chat:${chatId}`));
      pusherClient.unbind("incoming-message", messageHandler);
    };
  }, [chatId]);

  const scrollDownRef = useRef<HTMLDivElement | null>(null);

  const formatTimestamp = (timestamp: number) => {
    return format(timestamp, "HH:mm");
  };

  return (
    <div
      id='messages'
      className='flex h-full flex-1 flex-col-reverse gap-4 p-3 overflow-y-auto scrollbar-thumb-blue scrollbar-thumb-rounded scrollbar-track-blue-lighter scrollbar-w-2 scrolling-touch max-md:pt-24 max-md:pb-14'
    >
      <div ref={scrollDownRef} />

      {messages.map((message, index) => {
        const isCurrentUser = message.senderId === sessionId;
        const isCurrentMenuVisible = visibleMenu.includes(message.id);
        const handleMenu = (id: string) => {
          if (isCurrentMenuVisible) {
            setVisibleMenu((p) => {
              const filteredArray = p.filter((item) => item !== id);
              return filteredArray;
            });
          } else {
            setVisibleMenu((p) => [...p, id]);
          }
        };

        const hasNextMessageFromSameUser =
          messages[index - 1]?.senderId === messages[index].senderId;

        return (
          <div
            className='chat-message group transition'
            onClick={() => handleMenu(message.id)}
            key={`${message.id}-${message.timestamp}`}
          >
            <div
              className={cn("flex items-end", {
                "justify-end": isCurrentUser,
              })}
            >
              <div
                className={cn(
                  "flex flex-col space-y-2 text-base max-w-xs mx-2",
                  {
                    "order-1 items-end": isCurrentUser,
                    "order-2 items-start": !isCurrentUser,
                  }
                )}
              >
                <span
                  className={cn(
                    "px-4 py-2 rounded-lg flex flex-col items-start justify-center",
                    {
                      "bg-lime-500 text-white": isCurrentUser,
                      "bg-gray-200 text-gray-900": !isCurrentUser,
                      "rounded-br-none":
                        !hasNextMessageFromSameUser && isCurrentUser,
                      "rounded-bl-none":
                        !hasNextMessageFromSameUser && !isCurrentUser,
                    }
                  )}
                >
                  <div className='flex items-center justify-center'>
                    {message.text}{" "}
                    <span
                      className={cn(
                        "ml-2 text-xs flex flex-col items-end justify-end ",
                        {
                          "text-white": isCurrentUser,
                          "text-gray-400": !isCurrentUser,
                        }
                      )}
                    >
                      {formatTimestamp(message.timestamp)}
                      {isCurrentUser && (
                        <GripHorizontal
                          size={25}
                          className='group-hover:text-black/30 transition'
                        />
                      )}
                    </span>
                  </div>
                  {isCurrentUser && isCurrentMenuVisible && (
                    <div
                      className={cn(
                        "flex flex-col items-start mt-5 justify-center bg-white w-full rounded-md px-5 text-black gap-y-1 py-4 mb-2",
                        {
                          "rounded-br-none": isCurrentUser,
                          "rounded-bl-none": !isCurrentUser,
                        }
                      )}
                    >
                      <div className='flex items-center justify-center w-full font-bold mb-3'>
                        Actions
                      </div>
                      <div className='flex items-center rounded-md bg-lime-500 w-full p-2 text-white font-semibold hover:bg-lime-600  transition cursor-pointer gap-x-5 pr-8'>
                        <Copy /> Copy
                      </div>
                      <div className='flex items-center rounded-md bg-lime-500 w-full p-2 text-white font-semibold hover:bg-lime-600  transition cursor-pointer gap-x-5 pr-8'>
                        <Edit />
                        Edit?
                      </div>
                      <div className='flex items-center rounded-md bg-lime-500 w-full p-2 text-white font-semibold hover:bg-lime-600  transition cursor-pointer gap-x-5 pr-8'>
                        <EyeOff />
                        Hide
                      </div>
                      <div className='flex items-center rounded-md bg-red-500/80 w-full p-2 text-white font-semibold hover:bg-red-700  transition cursor-pointer gap-x-5 pr-8'>
                        <Trash />
                        Delete
                      </div>
                    </div>
                  )}
                </span>
              </div>

              <div
                className={cn("relative w-6 h-6", {
                  "order-2": isCurrentUser,
                  "order-1": !isCurrentUser,
                  invisible: hasNextMessageFromSameUser,
                })}
              >
                <Image
                  fill
                  src={
                    isCurrentUser ? (sessionImg as string) : chatPartner.image
                  }
                  alt='Profile picture'
                  referrerPolicy='no-referrer'
                  className='rounded-full'
                />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Messages;

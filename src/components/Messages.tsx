"use client";

import { pusherClient } from "@/lib/pusher";
import { cn, toPusherKey } from "@/lib/utils";
import { Message } from "@/lib/validations/message";
import axios from "axios";
import { format } from "date-fns";
import { Copy, Edit, Edit2, EyeOff, GripHorizontal, Trash } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { FC, useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";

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
  const [mounted, setMounted] = useState(false);
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [visibleMenu, setVisibleMenu] = useState<String[]>([]);
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    pusherClient.subscribe(toPusherKey(`chat:${chatId}`));

    const messageHandler = (message: Message) => {
      setMessages((prev) => [message, ...prev]);
    };
    const deleteMessageHandler = (message: Message) => {
      setMessages((prev) => [...prev.filter((m) => m.id !== message.id)]);
    };

    pusherClient.bind("incoming-message", messageHandler);
    pusherClient.bind("deleting-message", deleteMessageHandler);

    return () => {
      pusherClient.unsubscribe(toPusherKey(`chat:${chatId}`));
      pusherClient.unbind("incoming-message", messageHandler);
      pusherClient.bind("deleting-message", deleteMessageHandler);
    };
  }, [chatId]);

  const scrollDownRef = useRef<HTMLDivElement | null>(null);

  const formatTimestamp = (timestamp: number) => {
    return format(timestamp, "HH:mm");
  };

  if (!mounted) {
    return <></>;
  }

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

        const handleDelete = async (message: Message) => {
          await axios.delete("/api/delete-message", {
            data: {
              message,
              chatId,
            },
          });
          toast.success(`Message [ ${message.text} ] deleted succesfully`);
          router.refresh();
        };

        const handleAction = (action: string, message: Message) => {
          switch (action) {
            case "copy":
              navigator.clipboard.writeText(message.text);
              toast.success("Message copied to clipbiard");
              break;
            case "edit":
              console.log(action, message.text);
              break;
            case "hide":
              console.log(action, message.text);
              break;
            case "delete":
              handleDelete(message);
              break;
          }
        };

        const hasNextMessageFromSameUser =
          messages[index - 1]?.senderId === messages[index].senderId;

        return (
          <div
            className='chat-message group transition'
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
                      "bg-gradient-to-br from-green-500 via-green-400 to-lime-300 text-white":
                        isCurrentUser,
                      "bg-gray-200 text-gray-900": !isCurrentUser,
                      "rounded-br-none":
                        !hasNextMessageFromSameUser && isCurrentUser,
                      "rounded-bl-none":
                        !hasNextMessageFromSameUser && !isCurrentUser,
                    }
                  )}
                >
                  <div
                    onClick={() => handleMenu(message.id)}
                    className={cn(
                      "flex items-center justify-between  w-full cursor-default",
                      {
                        "cursor-pointer": isCurrentUser,
                      }
                    )}
                  >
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
                      {/* <div className='flex items-center justify-center w-full font-bold mb-3'>
                        Actions
                      </div> */}
                      <div
                        onClick={() => handleAction("copy", message)}
                        /* className='flex items-center rounded-md bg-green-400 w-full p-2 text-white font-semibold cursor-pointer hover:bg-green-500  transition cursor-pointer gap-x-5 pr-8' */
                        className='flex items-center w-full hover:rounded-md hover:bg-gray-100 transition-all border-lime-600 border p-2 gap-x-5 pr-8 rounded-md font-semibold cursor-pointer'
                      >
                        <Copy className='text-lime-500' /> Copy
                      </div>
                      <div
                        onClick={() => handleAction("edit", message)}
                        /* className='flex items-center rounded-md bg-green-400 w-full p-2 text-white font-semibold cursor-pointer hover:bg-green-500  transition cursor-pointer gap-x-5 pr-8' */
                        className='flex items-center w-full hover:rounded-md hover:bg-gray-100  transition-all border-lime-600 border p-2 gap-x-5 pr-8 rounded-md font-semibold cursor-pointer'
                      >
                        <Edit className='text-lime-500' />
                        Edit
                      </div>
                      <div
                        onClick={() => handleAction("hide", message)}
                        /* className='flex items-center rounded-md bg-green-400 w-full p-2 text-white font-semibold cursor-pointer hover:bg-green-500  transition cursor-pointer gap-x-5 pr-8' */
                        className='flex items-center w-full hover:rounded-md hover:bg-gray-100 transition-all border-lime-600 border p-2 gap-x-5 pr-8 rounded-md font-semibold cursor-pointer'
                      >
                        <EyeOff className='text-lime-500' />
                        Hide
                      </div>
                      <div
                        onClick={() => handleAction("delete", message)}
                        /* className='flex items-center rounded-md bg-red-500/80 w-full p-2 text-white font-semibold cursor-pointer hover:bg-red-700  transition cursor-pointer gap-x-5 pr-8' */
                        className='flex items-center w-full hover:rounded-md bg-red-100 hover:bg-red-200 transition-all border-red-600 border p-2 gap-x-5 pr-8 rounded-md font-semibold cursor-pointer text-red-500 '
                      >
                        <Trash className='text-red-500' />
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

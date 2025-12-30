import React, { useEffect } from "react"
import { assets } from "../assets/assets"
import moment from "moment"
import Markdown from "react-markdown"
import Prism from "prismjs"

const Message = ({ message }) => {

  useEffect(() => {
    Prism.highlightAll()
  }, [message.content])

  return (
    <div>

      {/* USER MESSAGE */}
      {message.role === "user" ? (
        <div className="flex items-start justify-end my-4 gap-2">

          <div
            className="
              flex flex-col gap-2 px-4 py-2
              max-w-2xl
              bg-gradient-to-br from-[#3E1F66] to-[#2A123F]
              border border-[#80609F]/40
              rounded-xl
            "
          >
            <p className="text-sm text-white">
              {message.content}
            </p>

            <span className="text-xs text-gray-300">
              {moment(message.timestamp).fromNow()}
            </span>
          </div>

          <img
            src={assets.user_icon}
            alt=""
            className="w-8 h-8 rounded-full"
          />
        </div>
      ) : (

        /* BOT MESSAGE */
        <div className="flex justify-start my-4">

          <div
            className="
              inline-flex flex-col gap-2 px-4 py-3
              max-w-3xl
              bg-gradient-to-br from-[#3A1D5C] to-[#1C0F2E]
              border border-[#80609F]/40
              rounded-xl
            "
          >
            {message.isImage ? (
              <img
                src={message.content}
                alt=""
                className="w-full max-w-md rounded-lg"
              />
            ) : (
              <div className="text-sm text-gray-200 reset-tw">
                <Markdown>{message.content}</Markdown>
              </div>
            )}

            <span className="text-xs text-gray-400">
              {moment(message.timestamp).fromNow()}
            </span>
          </div>

        </div>
      )}

    </div>
  )
}

export default Message

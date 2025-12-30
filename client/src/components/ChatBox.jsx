/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable no-unused-vars */
import React, { useEffect, useRef, useState } from "react"
import { useAppContext } from "../context/AppContext"
import { assets } from "../assets/assets"
import Message from "./Message"

const ChatBox = () => {
  const containerRef = useRef(null)

  const { selectedChat, theme } = useAppContext()

  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(false)

  const [prompt, setPrompt] = useState("")
  const [mode, setMode] = useState("text")
  const [isPublished, setIsPublished] = useState(false)

  // ✅ Handle selected chat safely
  useEffect(() => {
    if (selectedChat && Array.isArray(selectedChat.messages)) {
      setMessages(selectedChat.messages)
    } else {
      setMessages([])
    }
  }, [selectedChat])

  // ✅ Send message
  const onSubmit = (e) => {
    e.preventDefault()
    if (!prompt.trim()) return

    const newMessage = {
      role: "user",
      type: mode, // text | image
      content: prompt,
      timestamp: new Date().toLocaleTimeString(),
      isPublished,
    }

    setMessages((prev) => [...prev, newMessage])
    setPrompt("")
    setIsPublished(false)
  }

  // ✅ Auto scroll
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTo({
        top: containerRef.current.scrollHeight,
        behavior: "smooth",
      })
    }
  }, [messages])

  return (
    <div className="flex-1 flex flex-col h-screen px-5 md:px-10 max-md:pt-14">

      {/* CHAT AREA */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <div ref={containerRef} className="flex-1 overflow-y-auto py-6">

          {messages.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-center">
              <img
                src={theme === "dark" ? assets.logo_full : assets.logo_full_dark}
                alt=""
                className="w-56"
              />
              <p className="mt-6 text-4xl sm:text-6xl text-gray-400 dark:text-white">
                Ask me anything.
              </p>
            </div>
          )}

          {/* MESSAGE LIST */}
          {messages.map((message, index) => (
            <Message key={index} message={message} />
          ))}

          {/* LOADER */}
          {loading && (
            <div className="flex justify-center gap-2 mt-4">
              <div className="w-2 h-2 rounded-full bg-gray-500 animate-bounce" />
              <div className="w-2 h-2 rounded-full bg-gray-500 animate-bounce" />
              <div className="w-2 h-2 rounded-full bg-gray-500 animate-bounce" />
            </div>
          )}
        </div>

        {/* IMAGE MODE OPTION */}
        {mode === "image" && (
          <div className="inline-flex items-center gap-2 mb-3 text-sm mx-auto text-gray-600 dark:text-gray-300">
            <p className="font-medium">
              Publish generated image to community
            </p>
            <input
              type="checkbox"
              checked={isPublished}
              onChange={(e) => setIsPublished(e.target.checked)}
              className="cursor-pointer"
            />
          </div>
        )}

        {/* INPUT AREA */}
        <form
          onSubmit={onSubmit}
          className="
            bg-primary/20 dark:bg-[#2B1D3A]
            border border-primary dark:border-[#80609F]/30
            rounded-full w-full max-w-3xl mx-auto
            mt-10 mb-10
            p-3 flex flex-col gap-2
            shadow-md
          "
        >
          <div className="flex gap-4 items-center">

            {/* MODE SELECT */}
            <select
              value={mode}
              onChange={(e) => setMode(e.target.value)}
              className="
                text-sm outline-none bg-transparent
                text-gray-700 dark:text-gray-200
                cursor-pointer
              "
            >
              <option value="text" className="text-black">
                Text
              </option>
              <option value="image" className="text-black">
                Image
              </option>
            </select>

            {/* PROMPT INPUT */}
            <input
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              type="text"
              placeholder={
                mode === "image"
                  ? "Describe the image you want..."
                  : "Type your prompt here..."
              }
              className="
                flex-1 text-sm outline-none bg-transparent
                text-gray-700 dark:text-gray-200
                placeholder-gray-400 dark:placeholder-gray-400
              "
              required
            />

            {/* SEND BUTTON */}
            <button type="submit" disabled={loading}>
              <img
                src={loading ? assets.stop_icon : assets.send_icon}
                className="w-8 cursor-pointer"
                alt=""
              />
            </button>

          </div>
        </form>
      </div>
    </div>
  )
}

export default ChatBox

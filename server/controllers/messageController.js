import axios from "axios"
import Chat from "../models/Chat.js"
import User from "../models/User.js"
import imagekit from "../configs/imageKit.js"
import openai from "../configs/openai.js"


// =======================
// TEXT MESSAGE CONTROLLER
// =======================
export const textMessageController = async (req, res) => {
  try {
    const userId = req.user._id.toString()

    // Credit check
    if (req.user.credits < 1) {
      return res.json({
        success: false,
        message: "You don't have enough credits"
      })
    }

    const { chatId, prompt } = req.body

    let chat = null

    // 1️⃣ Find existing chat
    if (chatId) {
      chat = await Chat.findOne({ _id: chatId, userId })
    }

    // 2️⃣ Create chat if not found
    if (!chat) {
      chat = await Chat.create({
        userId,
        userName: req.user.name,   // REQUIRED
        name: "New Chat",          // REQUIRED
        messages: []
      })
    }

    // 3️⃣ Push USER message (ALL required fields)
    chat.messages.push({
      isImage: false,
      isPublished: false,
      role: "user",
      content: prompt,
      timestamp: Date.now()
    })

    // 4️⃣ AI response
    const { choices } = await openai.chat.completions.create({
      model: "gemini-2.5-flash",
      messages: [{ role: "user", content: prompt }]
    })

    const reply = {
      isImage: false,
      isPublished: false,
      role: "assistant",
      content: choices[0].message.content,
      timestamp: Date.now()
    }

    // 5️⃣ Push AI message
    chat.messages.push(reply)
    await chat.save()

    // 6️⃣ Deduct credits
    await User.updateOne(
      { _id: userId },
      { $inc: { credits: -1 } }
    )

    res.json({
      success: true,
      chatId: chat._id,
      reply
    })

  } catch (error) {
    res.json({ success: false, message: error.message })
  }
}


// =======================
// IMAGE MESSAGE CONTROLLER
// =======================
export const imageMessageController = async (req, res) => {
  try {
    const userId = req.user._id.toString()

    // Credit check
    if (req.user.credits < 2) {
      return res.json({
        success: false,
        message: "You don't have enough credits"
      })
    }

    const { prompt, chatId, isPublished } = req.body

    let chat = null

    // 1️⃣ Find existing chat
    if (chatId) {
      chat = await Chat.findOne({ _id: chatId, userId })
    }

    // 2️⃣ Create chat if not found
    if (!chat) {
      chat = await Chat.create({
        userId,
        userName: req.user.name,  // REQUIRED
        name: "New Chat",         // REQUIRED
        messages: []
      })
    }

    // 3️⃣ Push USER message
    chat.messages.push({
      isImage: false,
      isPublished: false,
      role: "user",
      content: prompt,
      timestamp: Date.now()
    })

    // 4️⃣ Encode prompt
    const encodedPrompt = encodeURIComponent(prompt)

    // 5️⃣ Generate image
    const generatedImageUrl =
      `${process.env.IMAGEKIT_URL_ENDPOINT}/ik-genimg-prompt-${encodedPrompt}/quickgpt/${Date.now()}.png?tr=w-800,h-800`

    const aiImageResponse = await axios.get(generatedImageUrl, {
      responseType: "arraybuffer"
    })

    // 6️⃣ Convert to base64
    const base64Image = `data:image/png;base64,${Buffer
      .from(aiImageResponse.data, "binary")
      .toString("base64")}`

    // 7️⃣ Upload to ImageKit
    const uploadResponse = await imagekit.upload({
      file: base64Image,
      fileName: `${Date.now()}.png`,
      folder: "quickgpt"
    })

    const reply = {
      isImage: true,
      isPublished: isPublished || false,
      role: "assistant",
      content: uploadResponse.url,
      timestamp: Date.now()
    }

    // 8️⃣ Push AI image message
    chat.messages.push(reply)
    await chat.save()

    // 9️⃣ Deduct credits
    await User.updateOne(
      { _id: userId },
      { $inc: { credits: -2 } }
    )

    res.json({
      success: true,
      chatId: chat._id,
      reply
    })

  } catch (error) {
    res.json({ success: false, message: error.message })
  }
}

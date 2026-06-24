import { useState, useEffect } from "react"
import { Form } from "../components/form/Form"
import { SubmittedMessage } from "../components/submitted_message/SubmittedMessage"
import { API_URL_HAPPY_THOUGHTS } from "../Constants"
import { Loader } from "../components/reusable/Loader"
import { ErrorMessage } from "../components/reusable/ErrorMessage"
import { Navbar } from "../components/reusable/Navbar"


export const HappyThoughts = () => {
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  const localUser = localStorage.getItem("user")

  const user = localUser && localUser !== "undefined" ? JSON.parse(localUser) : null

  const token = user?.accessToken

  const handleLikes = async (id) => {
    try {

      // [ ] ändra till rätt like route, har inte skapat den i backend än
      const response = await fetch(`${API_URL_HAPPY_THOUGHTS}/${id}/like`, {
        method: "PATCH"
      })

      const json = await response.json()

      if (response.ok && json.success) {
        const updatedMessage = json.response

        setMessages(prevMessages => prevMessages.map(msg => msg._id === updatedMessage._id ? updatedMessage : msg))
      }


    } catch (error) {
      console.error("Error liking message:", error)
    }
  }


  const deleteMessage = async (id) => {
    console.debug("deleteMessage called with id:", id)
    if (!id) return
    if (!token) {
      console.warn("Cannot delete: no token (token variable):", token)
      return
    }

    const url = `${API_URL_HAPPY_THOUGHTS}/${id}`
    console.debug("DELETE url:", url, "Authorization:", `Bearer ${token}`)

    try {
      const response = await fetch(url, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        }
      })

      // läs body (om finns) utan att anta JSON
      let body = null
      try { body = await response.text() } catch (e) { body = null }

      console.debug("DELETE response status:", response.status, "body:", body)

      if (!response.ok) {
        console.error("Delete failed:", response.status, body)
        return
      }

      // success — uppdatera UI
      setMessages(prev => prev.filter(m => m._id !== id))
      console.debug("Deleted from state:", id)
    } catch (error) {
      console.error("Error deleting message:", error)
    }
  }

  // Kontrollera ägarskap och anropa deleteMessage om användaren är ägare
  const handleDelete = (id, author) => {
    const authorId = author?._id || author?.id || author?.user?._id || author?.user?.id || author
    const userId = user?.id || user?._id

    if (!id) return
    if (!userId) {
      console.warn("Cannot delete: no logged in user")
      return
    }

    if (!authorId) {
      console.warn("Cannot delete: message has no author id")
      return
    }

    if (String(userId) !== String(authorId)) {
      console.warn("Cannot delete: not the owner")
      return
    }

    // owner confirmed — call deleteMessage
    deleteMessage(id)
  }

  const handleEdit = async (id, newText) => {
    if (!token) {
      alert("You have to be logged in to edit messages")
      return
    }

    try {
      const response = await fetch(`${API_URL_HAPPY_THOUGHTS}/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ message: newText })
      })

      const json = await response.json()
      console.debug("edit response raw:", json)

      if (response.ok && json.success) {
        const updatedMessage = json.response

        // försök parse om author är en stringified JSON
        let updatedAuthor = updatedMessage?.author
        if (typeof updatedAuthor === "string") {
          try {
            updatedAuthor = JSON.parse(updatedAuthor)
          } catch (e) {
            // parsing failed -> leave as string (id)
          }
        }

        // Om backend returnerade bara id/primtiv, återanvänd tidigare author-objekt från state
        if (!updatedAuthor || typeof updatedAuthor !== "object") {
          const original = messages.find(m => m._id === id)
          updatedAuthor = original?.author ?? updatedAuthor
        }

        const normalizedUpdated = { ...updatedMessage, author: updatedAuthor }
        setMessages(prev => prev.map(m => m._id === normalizedUpdated._id ? normalizedUpdated : m))
      } else {
        alert(json.message || "Couldn't update the message")
      }
    } catch (error) {
      console.error("Error updating message:", error)
    }
  }

  useEffect(() => {

    const fetchMessages = async () => {
      try {
        const res = await fetch(`${API_URL_HAPPY_THOUGHTS}/`,)
        const json = await res.json()

        if (!json.success) {
          console.error("an error occured")
          setError(true)
        }

        setMessages(json.response)
        console.log("Fetched messages:", json.response)
        setLoading(false)
      } catch (error) {
        console.log("error: couldn't fetch the messages", error)
        setLoading(false)
        setError(true)
      }
    }

    fetchMessages()


  }, [])
  return (
    <>
    <Navbar />
      <Form setMessages={setMessages} />
      {loading && <Loader />}
      {error && <ErrorMessage />}
      {(messages || []).map((message) =>
        <SubmittedMessage
          key={message._id}
          submittedMessage={message.message}
          timestamp={message.createdAt}
          likes={message.hearts}
          _id={message._id}
          author={message.author}
          user={user}
          onLike={handleLikes}
          onDelete={handleDelete}
          onEdit={handleEdit}
        />
      )}
    </>
  )
}
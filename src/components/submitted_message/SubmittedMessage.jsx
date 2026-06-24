import styled from "styled-components"
import { Card } from "../reusable/Card"
import { LikeButton } from "./LikeButton"
import { DateDisplay } from "./DisplayDate"
import { DeleteButton } from "./DeleteButton"
import { EditButton } from "./EditButton"
import { useState } from "react"
import { EditInput } from "./EditInput"

const StyledWrapper = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between
`

const StyledMessage = styled.p`
  font-size: 13px;

  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    font-size: 15px;
  }
`
const StyledButtonWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`

const StyledInfo = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 10px;
  flex-direction: row;
  color: ${({ theme }) => theme.color.text.secondary};
`

const StyledAuthor = styled.div`
  font-size: 12px;
  color: ${({ theme }) => theme.color.text.secondary};
  margin-bottom: 6px;
`

const StyledAuthorSmall = styled.span`
  font-size: 12px;
  color: ${({ theme }) => theme.color.text.secondary};
  margin-right: 12px;
`

export const SubmittedMessage = ({ submittedMessage, timestamp, likes, _id, onLike, onDelete, onEdit, author, user }) => {
  const [ isEditing, setIsEditing] = useState(false)

  const authorName =
    author?.firstName ||
    author?.name ||
    author?.user?.firstName ||
    author?.savedUser?.firstName ||
    (typeof author === "string" ? author : "") ||
    "Unknown"

  const authorId =
    author?.id ||
    author?._id ||
    author?.user?._id ||
    (typeof author === "string" ? author : null)

  const userId = user?.id || user?._id || user?.savedUser?.id || user?.savedUser?._id
  const isOwner = !!userId && !!authorId && String(userId) === String(authorId)

  const handleSave = (newText) => {
    onEdit(_id, newText)
    setIsEditing(false)
  }

   const handleDeleteClick = () => {
    console.debug("SubmittedMessage: request delete", { id: _id, author })
    // anropa parent med id + author
    onDelete?.(_id, author)
  }

  const handleEditClick = () => {
    if (!isOwner) {
      console.warn("Cannot edit: not owner")
      return
    }
    setIsEditing(true)
  }

  return (
    <Card variant="submitted">

      {isEditing ? (
        <EditInput 
          initialMessage={submittedMessage}
          onSave={handleSave}
          onCancel={() => setIsEditing(false)}
        />
      ) : (
        <>
          <StyledAuthor>{authorName !== "Unknown" ? authorName : ""}</StyledAuthor>
          <StyledWrapper>
            <StyledMessage>{submittedMessage}</StyledMessage>
            <StyledButtonWrapper>
              {isOwner && <DeleteButton onClick={handleDeleteClick} />}
              {isOwner && <EditButton onClick={handleEditClick} />}
            </StyledButtonWrapper>
          </StyledWrapper>

          <StyledInfo>
            <LikeButton likes={likes} _id={_id} onLike={onLike} />
            <DateDisplay timestamp={timestamp} />
            
          </StyledInfo>
        </>
      )}

    </Card>
  )
}


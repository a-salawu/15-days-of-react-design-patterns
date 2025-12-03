import React, { useState } from 'react'
import LoadingSpinner from '../common/LoadingSpinner'
import ErrorMessage from '../common/ErrorMessage'
import ProfileHeader from './ProfileHeader'
import PostsList from '../post/PostsList'

const UserProfilePresenter = ({ user, posts, loading, error, onRetry }) => {
    // these states live in the presenter because 
    // 1. they are not directly involved in fetching or handling data
    // 2. they affect the ui directly 
    const [isEditing, setIsEditing] = useState(false)
    const [formData, setFormData] = useState({})

    if (loading) {
        return (
            <LoadingSpinner message='Loading user profile...' />
        )
    }
    if (error) {
        return (
            <ErrorMessage
                title='Ooops! Something went wrong'
                error={error}
                onRetry={onRetry}
            />
        )
    }
    const handleSaveProfile = async () => {
        const result = await onUpdateUser(formData)
        if (result.success) {
            setIsEditing(false)
        }
    }
    const handleCancelEdit = () => {
        setIsEditing(false)
        if(user) {
            setFormData({
                name: user.name,
                email: user.email,
                bio: user.bio,
            })
        }
    }
    const handleInputChange = (field, value) => {
        setFormData((prev) => ({
            ...prev,
            [field]: value
        }))
    }
    return (
        <div>
            <ProfileHeader
                user={user}
                isEditing={isEditing}
                formData={formData}
                onStartEditing={handleStartEditing}
                onSaveProfile={handleSaveProfile}
                onCancelEdit={handleCancelEdit}
                onInputChange={handleInputChange}
            />
            <PostsList posts={posts} />
        </div>
    )
}

export default UserProfilePresenter
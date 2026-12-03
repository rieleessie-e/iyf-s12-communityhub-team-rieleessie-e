const prisma = require('../config/prisma')

const getProfile = async (req, res) => {
  try {
    const { userId } = req.params
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, name: true, email: true, bio: true, avatar: true, createdAt: true }
    })
    if (!user) {
      return res.status(404).json({ message: 'Profile not found' })
    }
    return res.status(200).json(user)
  } catch (error) {
    return res.status(500).json({ message: 'Failed to get profile', error: error.message })
  }
}

const updateProfile = async (req, res) => {
  try {
    const { userId } = req.params
    const { name, bio, avatar } = req.body
    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: { name, bio, avatar }
    })
    return res.status(200).json(updatedUser)
  } catch (error) {
    return res.status(500).json({ message: 'Failed to update profile', error: error.message })
  }
}

module.exports = { getProfile, updateProfile }

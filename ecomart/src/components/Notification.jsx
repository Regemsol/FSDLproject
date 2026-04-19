import React from 'react'
import { useCart } from '../context/CartContext'
import styles from './Notification.module.css'

export default function Notification() {
  const { notification } = useCart()
  if (!notification) return null
  return (
    <div className={styles.toast}>
      {notification}
    </div>
  )
}

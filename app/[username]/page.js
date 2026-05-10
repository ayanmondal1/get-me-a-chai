import React from 'react'
import PaymentPage from '@/components/PaymentPage'
import { notFound } from "next/navigation"
import connectDb from '@/db/connectDb'
import User from '@/models/User'


const Username = async ({ params }) => {
  const { username } = await params
  //if the username is not present in the databse. shown a 404 page
  const checkUser = async () => {
    await connectDb()
    let u = await User.findOne({ username: username })

    if (!u) {
      notFound()
    }
  }
  await checkUser()

  return (
    <>
      <PaymentPage username={username} />
    </>
  )
}

export default Username

export async function generateMetadata({ params }) {
  const { username } = await params
  return {
    title: `Support ${username} with a Chai ☕`,
  }
}
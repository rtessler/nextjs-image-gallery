"use client"
import React from 'react'

import { Button } from "react-bootstrap"

interface ErrorPageProps {
    error: Error,
    reset: () => void
}

export default function Error({error, reset}: ErrorPageProps) {
  return (
    <>
        <div>error badness</div>
        <Button onClick={reset}>Try again</Button>
    </>
  )
}

import React from 'react'



export default async function Page() {

    await new Promise((resolve) => setTimeout(resolve, 1000));

    // throw Error("badness")

  return (
    <div>hello</div>
  )
}

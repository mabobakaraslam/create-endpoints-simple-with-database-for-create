// File: page.tsx located in app/ directory

import Link from "next/dist/client/link";

 
export default function page() {
  return (
    <div>
      <Link href="/users"><button className="bg-amber-600 p-5 cursor-pointer">View All Users</button></Link>
      <Link href="/users/create"><button className="bg-blue-600 p-5 cursor-pointer">Save New User</button></Link>
    </div>
  )
}
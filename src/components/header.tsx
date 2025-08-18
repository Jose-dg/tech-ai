// import { UserButton } from "@clerk/nextjs"
import { HeaderLogo } from "./header-logo"
import WelcomeMsg from "./welcome-msg"
import { Navigation } from "./navigation"
import ButtonAuth from "./auth/ButtonAuth"

export const Header = () => {
  return (
    <header className="bg-gradient-to-b from-blue-700 to-blue-500 px-4 py-8 lg:px-16 pb-36">
    {/* <header className="bg-black px-4 py-8 lg:px-16 pb-36"> */}
      <div className="max-w-screen-2xl mx-auto">
      <div className="w-full flex items-center justify-between mb-14">
         <div className="flex items-center lg:gap-x-16">
            <HeaderLogo/>
            <Navigation/>
            <ButtonAuth/>
         </div>
         <div className="flex items-center lg:gap-x-16">
            {/* <UserButton afterSignOutUrl="/"/> */}
         </div>
      </div>

      </div>
      <WelcomeMsg/>
    </header>
  )
}



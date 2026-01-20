import LoginForm from '@/components/pages/login/loginForm'
import { SideHero } from '@/components/pages/sign-up'

function Login() {
  return (
  <>
   <div className="flex h-screen w-full overflow-hidden font-display">
        <SideHero />
        <LoginForm />
      </div></>
  )
}

export default Login
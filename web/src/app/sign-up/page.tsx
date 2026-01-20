import { SideHero, SignUpForm } from '@/components/pages/sign-up'

function SignUp() {
  return (
    <>
      <div className="flex h-screen w-full overflow-hidden font-display">
      <SideHero />
      <SignUpForm />
    </div>
    </>
  )
}

export default SignUp
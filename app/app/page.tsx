import Link from "next/link"

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 text-primary-bg">
      <div className="max-w-2xl text-center">
        <h1 className="text-5xl font-bold mb-4 text-secondary">Welcome to Niu-U</h1>
        <p className="text-xl text-gray-600 mb-8">
          Your personalized digital-life dashboard. Manage your goals, progress,
          notifications, and discovery content across all microservices.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/login"
            className="px-8 py-4 bg-primary text-gray-900 font-semibold rounded-lg hover:bg-primary-dark transition-colors"
          >
            Sign In
          </Link>
          <Link
            href="/register"
            className="px-8 py-4 border-2 border-primary text-primary rounded-lg hover:bg-neutral hover:text-gray-900 transition-colors"
          >
            Create Account
          </Link>
        </div>
      </div>
    </main>
  )
}
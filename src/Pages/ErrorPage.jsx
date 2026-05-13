import { Link, useRouteError } from "react-router-dom"

const ErrorPage = () => {
  const error = useRouteError()
  console.error(error)

  const status = error?.status || "Oops"
  const message = error?.statusText || error?.message || "Something went wrong."

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6 text-gray-900">
      <div className="max-w-xl rounded-3xl border border-gray-300 bg-white p-10 shadow-xl text-center">
        <h1 className="text-6xl font-bold text-blue-700">{status}</h1>
        <p className="mt-4 text-2xl font-semibold">{message}</p>
        <p className="mt-2 text-gray-600">The page you requested could not be loaded.</p>
        <Link
          to="/"
          className="mt-8 inline-block rounded-full bg-blue-600 px-6 py-3 text-white transition hover:bg-blue-700"
        >
          Go Home
        </Link>
      </div>
    </div>
  )
}

export default ErrorPage

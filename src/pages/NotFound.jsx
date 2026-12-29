import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="wrap py-28">
      <title>Page not found | Mohammed Ratlam Wala</title>
      <h1 className="text-5xl">This page doesn’t exist.</h1>
      <p className="mt-4 mb-8">The link may be out of date.</p>
      <Link to="/" className="btn btn-primary">Go to the home page</Link>
    </section>
  )
}

export default function About() {
  return (
    <div className="min-h-screen bg-purple-100 py-16 px-6">

      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-8">

        <h1 className="text-4xl font-bold text-center mb-6">
          About BitLinks
        </h1>

        <p className="text-gray-700 text-lg leading-8">
          BitLinks is a simple and powerful URL shortener that helps users
          convert long URLs into short, easy-to-share links.
        </p>

        <p className="text-gray-700 text-lg leading-8 mt-4">
          Users can create short links, track clicks, and manage their URLs
          from one place. Our goal is to provide a fast, secure and simple
          link management experience.
        </p>

        <div className="grid md:grid-cols-3 gap-5 mt-8">

          <div className="bg-purple-100 p-5 rounded-lg">
            <h2 className="font-bold text-xl">
              Fast
            </h2>
            <p>
              Generate short links instantly.
            </p>
          </div>

          <div className="bg-purple-100 p-5 rounded-lg">
            <h2 className="font-bold text-xl">
              Secure
            </h2>
            <p>
              Your links are safely managed.
            </p>
          </div>

          <div className="bg-purple-100 p-5 rounded-lg">
            <h2 className="font-bold text-xl">
              Analytics
            </h2>
            <p>
              Track your link clicks easily.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}
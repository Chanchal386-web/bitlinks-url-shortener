export default function Github() {
  return (
    <div className="min-h-screen bg-purple-100 py-16 px-6">

      <div className="max-w-3xl mx-auto bg-white p-8 rounded-lg shadow-lg text-center">

        <h1 className="text-4xl font-bold mb-5">
          BitLinks GitHub
        </h1>

        <p className="text-gray-700 text-lg mb-6">
          You can check the source code of this URL Shortener project
          on GitHub.
        </p>

        <a
          href="https://github.com/"
          target="_blank"
          className="bg-purple-600 text-white px-6 py-3 rounded-lg font-bold"
        >
          Visit GitHub
        </a>

      </div>

    </div>
  );
}
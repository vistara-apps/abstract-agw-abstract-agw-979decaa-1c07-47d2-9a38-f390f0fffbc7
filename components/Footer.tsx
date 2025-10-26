export function Footer() {
  return (
    <footer className="bg-gray-800 border-t border-gray-700 py-6">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
          <div className="text-sm text-gray-400">
            <p>Powered by Abstract Testnet (Chain ID: 11124)</p>
          </div>
          
          <div className="flex items-center space-x-6">
            <a
              href="https://explorer.testnet.abs.xyz"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-blue-500 hover:text-blue-400"
            >
              Block Explorer
            </a>
            <a
              href="https://docs.abs.xyz"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-blue-500 hover:text-blue-400"
            >
              Documentation
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

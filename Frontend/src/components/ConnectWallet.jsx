import { useWeb3Context } from "../context/web3Context";
import { connectWallet } from "../utils/connectWallet";

const ConnectWallet = () => {
  const { setWeb3State } = useWeb3Context();

  const handleConnect = async () => {
    const res = await connectWallet();
    if (res) {
      console.log("Wallet connected successfully");
      setWeb3State((prev) => ({
        ...prev,
        account: res.account,
        contract: res.contract,
      }));
    } else {
      console.log("Failed to connect wallet");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white p-6 rounded-lg shadow-lg">
        <h2 className="text-xl font-semibold text-center mb-4 text-gray-800">Connect Your Wallet</h2>
        <p className="text-center text-gray-600 mb-6">Please connect your wallet to continue</p>
        <button
          onClick={handleConnect}
          className="w-full py-2 px-4 bg-blue-500 text-white rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400 transition duration-300 ease-in-out"
        >
          Connect Wallet
        </button>
      </div>
    </div>
  );
};

export default ConnectWallet;

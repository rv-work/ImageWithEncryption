import {ethers} from "ethers";
import {ABI as contractABI  } from "./abi.js";

export const connectWallet = async () => {
  if (window.ethereum) {
    try {
      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
      });
      const account = accounts[0];
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();

      const msg = "Welcome to the DApp!";
      const signature = await signer.signMessage(msg);
      console.log("signature", signature);

      const res = await fetch(`http://localhost:5000/api/auth/?address=${account}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ signature }),
      });

      const data = await res.json();
      const token = data.token; 
      console.log("token" , token);
      localStorage.setItem("token", token);

      const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3"; 
      const contractInstance = new ethers.Contract(
        contractAddress,
        contractABI,
        signer
      );
      return { account , contract : contractInstance };
    } catch (error) {
      console.error("Error connecting to wallet:", error);
    }
  } else {
    console.error("MetaMask is not installed");
  }
}
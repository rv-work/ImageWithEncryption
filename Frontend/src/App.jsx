import ConnectWallet from "./components/connectWallet"
import GetImages from "./components/GetImages"
import Upload from "./components/Upload"

const App = () => {
  return (
    <div>
      <ConnectWallet />
      <Upload />
      <GetImages />
    </div>
  )
}

export default App

import './App.css'
import Navbar from './components/navbar/Navbar'
import Banner from './components/banner/Banner'
import Footer from './components/footer/Footer'
import Auctions from './components/Auction/Auctions'
import { ToastContainer } from 'react-toastify';

function App() {

  return (
    <>
      <Navbar></Navbar>
      <Banner></Banner>
      <Auctions></Auctions>
      <Footer></Footer>

      <ToastContainer />
    </>
  )
}

export default App

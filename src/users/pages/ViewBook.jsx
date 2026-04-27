import React, { useEffect } from 'react'
import Header from '../components/Header'
// import { Button } from 'flowbite-react'
import { FaEye } from "react-icons/fa";
import { Button, Modal, ModalBody, ModalFooter, ModalHeader } from "flowbite-react";
import { useState } from "react";
import { getABookAPI, makePaymentAPI } from '../../services/allAPIs';
import { useParams } from 'react-router-dom';
import { loadStripe } from '@stripe/stripe-js';

function ViewBook() {
  const [token, setToken] = React.useState("")
  const { id } = useParams()
  console.log(id);

  const [book, setBook] = React.useState({})
  console.log(token);
  useEffect(() => {
    setToken(sessionStorage.getItem("token"))
    getBook(id)
  }, [token])

  const getBook = async (id) => {
    try {
      const reqHeader = {
        Authorization: `Bearer ${token}`
      }
      const response = await getABookAPI(id, reqHeader)
      console.log(response);
      setBook(response.data.book)
    }
    catch (err) {
      console.log(err);

    }
  }

  const handlePayment = async () => {
    console.log(book);
    //load stripe public key
    const stripe = await loadStripe('pk_test_51RxOkKRzAhi8NroWmMo0RnEA9hAhYNqbtthOf9BE88CqyDEyLcGmQah6Be1Vxaueax4LAlFjgchW3zScel7crr7N00KkEiCGmi');
    console.log(stripe);
    //set req header
    const token = sessionStorage.getItem("token");
    const reqHeader = {
      Authorization: `Bearer ${token}`,
    };
    //set req body
    const reqBody = {
      bookDetails: book
    }
    console.log(reqHeader);
      console.log(reqBody);
    try {
      const response = await makePaymentAPI(reqBody, reqHeader)
      console.log(response);
      const checkoutUrl = response.data.session.url 
      window.location.href=checkoutUrl
    } catch (err) {
      console.log(err);
    }

  }

  const [openModal, setOpenModal] = useState(false);
  // const [modalSize, setModalSize] = useState("md");
  return (
    <div>
      <Header />
      <div>

        <p onClick={() => setOpenModal(true)}>            <span style={{ float: 'right', marginTop: '40px', marginRight: '50px' }} > <FaEye /></span>
        </p>
        <Modal size='7xl' show={openModal} onClose={() => setOpenModal(false)}>
          <ModalHeader>Real Images</ModalHeader>
          <ModalBody>
            <div className="flex justify-evenly space-y-6">
              <img src="https://img.bookchor.com/images/cover/bc/9780241743997_1.jpg" className='h-100 w-100' alt="" />
              <img src="https://img.bookchor.com/images/cover/bc/9780241743997_1.jpg" className='h-100 w-100' alt="" />
              <img src="https://img.bookchor.com/images/cover/bc/9780241743997_1.jpg" className='h-100 w-100' alt="" />

            </div>
          </ModalBody>
          <ModalFooter>

            <Button color="alternative" onClick={() => setOpenModal(false)}>
              Close
            </Button>
          </ModalFooter>
        </Modal>
      </div>
      <div className='flex justify-evenly p-20'>

        <div>
          <img src={book.imageUrl} className='h-100 w-100' alt="" />

        </div>

        <div className='text-center'>

          <h1 className='text-5xl '>{book.title}</h1>
          <h1 className='text-2xl my-3'>{book.author}</h1>
          <h1 className='text-2xl my-3'>Price : <strike> $56 </strike> $45</h1>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptates quas iusto ea, veniam, accusamus doloribus enim placeat vel sit dolorem ut, autem unde tempora? Molestiae deleniti iste facere in doloremque.</p>
          <div className='flex justify-evenly my-6'>
            <Button onClick={handlePayment} className='bg-amber-500 hover:bg-amber-950' type="submit">Buy</Button>
            <Button className='bg-amber-800 !text-amber-50 hover:bg-amber-950' type="submit">Back</Button>
          </div>
        </div>
        <div>

        </div>

      </div>

    </div>
  )
}

export default ViewBook

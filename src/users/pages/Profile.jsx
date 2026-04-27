import React from 'react'
import EditProfile from '../components/EditProfile'
import Header from '../components/Header'
import { TabItem, Tabs } from "flowbite-react";
import { HiAdjustments, HiClipboardList, HiUserCircle } from "react-icons/hi";
import { MdDashboard } from "react-icons/md";
import { Button, Checkbox, Label, TextInput } from "flowbite-react";
import { Link } from 'react-router-dom';
// import Link from "next/link";
import { Textarea } from "flowbite-react";
import { Card } from "flowbite-react";
import { addBookAPI } from '../../services/allAPIs';

function Profile() {

  const [bookDetails, setBookDetails] = React.useState({
    title: "",
    author: "",
    noofpages: "",
    imageUrl: "",
    price: "",
    dprice: "",
    abstract: "",
    publisher: "",
    language: "",
    isbn: "",
    category: "",
    userMail: "",
    uploadedImages: []
  })
  //to hold image url from handleUpload
  const [preview, setPreview] = React.useState("")
  //to hold image urls from handleUpload
  const [previewList, setPreviewList] = React.useState([])
  const handleUpload = (e) => {
    console.log(e.target.files[0]);
    let imgArray = bookDetails.uploadedImages
    if (imgArray.length < 3) {
      imgArray.push(e.target.files[0])
    }

    setBookDetails({ ...bookDetails, uploadedImages: imgArray })

    let imgUrl = URL.createObjectURL(e.target.files[0])
    console.log(imgUrl);
    setPreview(imgUrl)

    let imageListArray = previewList
    if (imageListArray.length < 3) {
      imageListArray.push(imgUrl)
    }
    setPreviewList(imageListArray)
    console.log(previewList);

  }


  const handleAddBook = async () => {
    console.log(bookDetails);
    const { title, author, noofpages, imageUrl, price, dprice, abstract, publisher, language, isbn, category, uploadedImages } = bookDetails
    if (title && author && noofpages && imageUrl && price && dprice && abstract && publisher && language && isbn && category && uploadedImages) {
      try {
        let token = sessionStorage.getItem("token")
        const reqHeader = {
          Authorization: `Bearer ${token}`
        }
        const reqBody = new FormData()
        // reqBody.append("title",title)
        for (let key in bookDetails) {
          if (key != "uploadedImages") {
            reqBody.append(key, bookDetails[key])
          }
          else {
            bookDetails.uploadedImages.forEach(item => (
              reqBody.append("uploadedImages", item)
            ))
          }
        }

        const response = await addBookAPI(reqBody, reqHeader)
        console.log(response);
        if (response.status === 200) {
          alert(response.data.message)
          setBookDetails({
            title: "",
            author: "",
            noofpages: "",
            imageUrl: "",
            price: "",
            dprice: "",
            abstract: "",
            publisher: "",
            language: "",
            isbn: "",
            category: "",
            userMail: "",
            uploadedImages: []
          })
        }
      }
      catch (err) {
        console.log(err);
        alert("Error while adding Book")
      }

    }
    else {
      alert("Please fill the form")
    }

  }

  return (
    <div>
      <Header />
      <div style={{ backgroundColor: '#e26d5c', height: '160px' }}>
        <img src="https://i.pinimg.com/originals/5c/bc/f4/5cbcf42384e992638df32657f7de7469.png" alt="" className='w-50 ms-30 pt-15' />
      </div>
      <div className='flex justify-between'>
        <div className='flex'>
          <h1 className='mt-30 ms-40 text-2xl'>Username </h1>
          <img src="https://www.pngall.com/wp-content/uploads/8/Verification-Blue-Tick-PNG.png" className='w-6 h-6 mt-31 ms-2' alt="" />
        </div>
        <div className='me-20'>
          <EditProfile />
        </div>

      </div>
      <div>
        <div className="overflow-x-auto mx-50">
          <Tabs aria-label="Full width tabs" variant="fullWidth">
            <TabItem active title="Sell Book" icon={HiClipboardList}>
              <form className='bg-amber-50 p-5'>
                <h1 className='text-3xl text-center m-5'>ADD BOOK</h1>
                <div className="flex justify-evenly  gap-4">
                  <div className='w-100'>
                    <div>

                      <TextInput onChange={(e) =>
                        setBookDetails({ ...bookDetails, title: e.target.value })} id="title" type="text" placeholder="Title" className='mb-3' required shadow />
                    </div>
                    <div>

                      <TextInput onChange={(e) =>
                        setBookDetails({ ...bookDetails, author: e.target.value })} id="author" type="text" placeholder="Author" className='mb-3' required shadow />
                    </div>
                    <div>

                      <TextInput onChange={(e) =>
                        setBookDetails({ ...bookDetails, noofpages: e.target.value })} id="repeat" type="text" placeholder="No of Pages" className='mb-3' required shadow />
                    </div>

                    <div>

                      <TextInput onChange={(e) =>
                        setBookDetails({ ...bookDetails, imageUrl: e.target.value })} id="title" type="text" placeholder="Image URL" className='mb-3' required shadow />
                    </div>
                    <div>

                      <TextInput onChange={(e) =>
                        setBookDetails({ ...bookDetails, price: e.target.value })} id="author" type="text" placeholder="Price" className='mb-3' required shadow />
                    </div>
                    <div>

                      <TextInput onChange={(e) =>
                        setBookDetails({ ...bookDetails, dprice: e.target.value })} id="repeat" type="text" placeholder="Discount Price" className='mb-3' required shadow />
                    </div>
                    <div className="max-w-md">

                      <Textarea onChange={(e) =>
                        setBookDetails({ ...bookDetails, abstract: e.target.value })} id="comment" placeholder="Abstract" className='mb-3' required rows={4} />
                    </div>
                  </div>
                  <div className='w-100'>
                    <div>

                      <TextInput onChange={(e) =>
                        setBookDetails({ ...bookDetails, publisher: e.target.value })} id="title" type="text" placeholder="Publisher" className='mb-3' required shadow />
                    </div>
                    <div>

                      <TextInput onChange={(e) =>
                        setBookDetails({ ...bookDetails, language: e.target.value })} id="author" type="text" placeholder="Language" className='mb-3' required shadow />
                    </div>
                    <div>

                      <TextInput onChange={(e) =>
                        setBookDetails({ ...bookDetails, isbn: e.target.value })} id="repeat" type="text" placeholder="ISBN" className='mb-3' required shadow />
                    </div>

                    <div>

                      <TextInput onChange={(e) =>
                        setBookDetails({ ...bookDetails, category: e.target.value })} id="title" type="text" placeholder="Category" className='mb-3' required shadow />
                    </div>
                    <div>
                      <Label>
                        <TextInput onChange={(e) => handleUpload(e)} id="author" type="file" className='mb-3' required shadow hidden />
                        {
                          preview ?
                            <div className='flex justify-evenly items-center'>
                              {previewList.length < 3 ? <div className='flex justify-evenly items-center'>
                                <img src={preview} className='h-50' alt="" width={'100px'} /> <img src="https://static.vecteezy.com/system/resources/previews/010/794/780/original/add-button-3d-icon-png.png" alt="" width={'50px'} />
                              </div> : ""}

                            </div>
                            : <img src="https://cdn-icons-png.flaticon.com/512/4791/4791767.png" className='h-50' alt="" />
                        }

                        {
                          preview && previewList.length <= 3 ?
                            <div className='flex justify-evenly items-center'>
                              {previewList.map(item => <img src={item} width={'100px'} />)}
                            </div> : ""

                        }
                      </Label>
                    </div>


                  </div>

                </div>
                <div className='flex justify-evenly'>
                  <Button onClick={handleAddBook} className='bg-amber-500' type="button">Add Book</Button>
                  <Button className='bg-amber-800 !text-amber-50' type="submit">Reset</Button>
                </div>
              </form>
            </TabItem>
            <TabItem title="Book status" icon={MdDashboard}>
              <Card className="">
                <div className='flex justify-evenly'>
                  <div className='w-100'>
                    <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                      Noteworthy technology acquisitions 2021
                    </h5>
                    <p className="font-normal text-gray-700 dark:text-gray-400">
                      Here are the biggest enterprise technology acquisitions of 2021 so far, in reverse chronological order.
                    </p>
                  </div>
                  <div>
                    <img src="https://img.bookchor.com/images/cover/bc/9780241743997_1.jpg" className='h-40 w-40' alt="" />

                  </div>
                </div>
              </Card>
            </TabItem>
            <TabItem title="Purchase History" icon={HiAdjustments}>
              <Card className="">
                <div className='flex justify-evenly'>
                  <div className='w-100'>
                    <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                      Noteworthy technology acquisitions 2021
                    </h5>
                    <p className="font-normal text-gray-700 dark:text-gray-400">
                      Here are the biggest enterprise technology acquisitions of 2021 so far, in reverse chronological order.
                    </p>
                  </div>
                  <div>
                    <img src="https://img.bookchor.com/images/cover/bc/9780241743997_1.jpg" className='h-40 w-40' alt="" />

                  </div>
                </div>
              </Card>        </TabItem>

          </Tabs>
        </div>
      </div>
    </div>
  )
}

export default Profile

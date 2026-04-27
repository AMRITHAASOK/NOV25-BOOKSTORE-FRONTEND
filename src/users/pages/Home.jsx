import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import { Button } from "flowbite-react";
import { Link } from "react-router-dom";
import PageFooter from "../../components/PageFooter";
import { viewHomeBooksAPI } from "../../services/allAPIs";

function Home() {

  const [token, setToken] = useState("");
  const [allBooks, setAllBooks] = useState([]);

  useEffect(() => {
    const storedToken = sessionStorage.getItem("token");
    setToken(storedToken);
    viewHomeBooks();
  }, []);

  const viewHomeBooks = async () => {
    try {
      const response = await viewHomeBooksAPI();
      setAllBooks(response.data.homeBook);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="bg-[#f5efe6]">

      <Header />

      {/* HERO */}
      <section className="w-full h-screen bg-[url(https://images6.alphacoders.com/346/346199.jpg)] bg-cover bg-center bg-fixed flex items-center justify-center">

        <div className="bg-black/30 backdrop-blur-md border border-white/20 
                        p-10 rounded-2xl text-center shadow-xl">

          <h1 className="text-5xl font-extrabold text-amber-50 tracking-wide">
            Dusty Pages
          </h1>

          <p className="text-amber-100 my-4 text-lg">
            Wonderful Gifts • Give your loved ones a story 📚
          </p>

          <input
            type="text"
            placeholder="Search books..."
            className="px-4 py-2 rounded-xl bg-white/80 outline-none w-72 mt-2"
          />
        </div>
      </section>

      {/* NEW ARRIVALS */}
      <section className="text-center py-20 px-5">
        <h1 className="text-3xl font-bold text-[#4b2e2e]">
          NEW ARRIVALS
        </h1>
        <p className="my-3 text-[#6b4226]">
          Explore Our Latest Collection
        </p>

        <div className="flex flex-wrap justify-center gap-6 mt-10">
          {
            allBooks.length > 0 ?
              allBooks.map((item) => (
                <div key={item._id}
                  className="w-72 bg-white rounded-2xl shadow-md overflow-hidden
                             hover:shadow-xl hover:-translate-y-2 transition duration-300">

                  <img
                    src={item.imageUrl}
                    alt=""
                    className="h-52 w-full object-cover"
                  />

                  <div className="p-4 text-center">
                    <h5 className="text-lg font-semibold text-[#4b2e2e]">
                      {item.title}
                    </h5>

                    <Link
                      to={`/viewbook/${item._id}`}
                      className="inline-block mt-3 text-sm text-[#6b4226] hover:underline"
                    >
                      View Details →
                    </Link>
                  </div>
                </div>
              ))
              : <p className="text-gray-500">No books found</p>
          }
        </div>

        <div className="flex justify-center mt-10">
          <Link to="/allBooks">
            <Button className="bg-[#6b4226] hover:bg-[#4b2e2e] text-white px-6 py-2 rounded-xl shadow-md">
              Explore More
            </Button>
          </Link>
        </div>
      </section>

      {/* FEATURED AUTHORS */}
      <section className="py-20 px-5">
        <h1 className="text-4xl text-center font-bold text-[#4b2e2e] mb-10">
          Featured Authors
        </h1>

        <div className="flex flex-col md:flex-row items-center gap-10 max-w-6xl mx-auto">

          <div className="md:w-1/2 text-[#6b4226] leading-relaxed">
            <h2 className="text-2xl font-semibold mb-4">
              Captivates with every word
            </h2>

            <p>
              Discover authors who bring stories to life with emotion and depth.
              Each page turns into a journey, each word crafted with passion.
              Dive into worlds beyond imagination and experience storytelling
              like never before.
            </p>
          </div>

          <div className="md:w-1/2">
            <img
              src="https://tse3.mm.bing.net/th/id/OIP.03gU17JBaD3hM2mYgJZP2gHaHa?rs=1&pid=ImgDetMain&o=7&rm=3"
              alt=""
              className="rounded-2xl shadow-lg w-full object-cover"
            />
          </div>

        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 px-5 text-center bg-[#efe3d7]">
        <h1 className="text-3xl font-bold text-[#4b2e2e]">
          Testimonials
        </h1>
        <p className="my-3 text-[#6b4226]">
          See What Others Are Saying
        </p>

        <div className="flex justify-center mt-10">
          <div className="bg-white p-6 rounded-2xl shadow-md max-w-2xl flex flex-col md:flex-row items-center gap-6">

            <img
              src="https://images.pexels.com/photos/2381069/pexels-photo-2381069.jpeg"
              alt=""
              className="w-40 h-40 rounded-2xl object-cover"
            />

            <div className="text-left">
              <p className="text-sm text-gray-600">
                "Absolutely loved the collection! The quality and variety are amazing.
                A perfect place for book lovers."
              </p>

              <h5 className="mt-3 font-semibold text-[#4b2e2e]">
                - Treesa Joseph
              </h5>
            </div>

          </div>
        </div>
      </section>

      <PageFooter />

    </div>
  );
}

export default Home;
import "./App.css";
export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Sections />
      <Footer />
    </>
  );
}

// ==============================
function Navbar() {
  return (
    <div className="w-[90%] mx-auto flex justify-between py-6 items-center">
      <div className="w-[20%]">
        <img src="/logo.png"></img>
      </div>
      <div>
        <NavList />
      </div>
    </div>
  );
}
function NavList() {
  return (
    <nav className="w-[80%]">
      <ul className=" hidden md:flex items-center justify-center gap-14 text-[14px] font-medium text-[#333333]">
        <li className="font-mono font-semibold hover:text-[#03344F]">Home</li>
        <li className="font-mono font-semibold hover:text-[#03344F]">
          Services
        </li>
        <li className="font-mono font-semibold hover:text-[#03344F]">
          Doctors
        </li>
        <li className="font-mono font-semibold hover:text-[#03344F]">
          Products
        </li>
        <li className="font-mono font-semibold hover:text-[#03344F]">
          Gallery
        </li>
      </ul>
      <img src="/menue.png" className="flex md:hidden"></img>
    </nav>
  );
}

function Hero() {
  return (
    <header className="bg-[url('/hero.jpg')] h-[749px] bg-cover bg-center w-full flex items-center justify-center md:justify-end">
      <Card
        title="New Arrival"
        info=" Discover Our New Collection"
        moreDetails="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus,
        luctus nec ullamcorper mattis."
        btnText="BUY NOW"
      />
    </header>
  );
}

function Card({ title, info, moreDetails, btnText }) {
  return (
    <div className="w-[90%] sm:w-[70%] mx:auto md:w-[50%] lg:w-[35%] bg-[#DFE9F4] md:mr-[70px] flex flex-col gap-2 rounded p-7">
      <h3 className="text-[#333333] text-[16px] font-mono font-semibold">
        {title}
      </h3>
      <p className="text-[#333333] text-[52px] font-mono font-bold">{info}</p>
      <p className="text-[18px] text-[#333333] font-mono font-medium">
        {moreDetails}
      </p>
      <button className="text-[16px] bg-[#054C73] rounded-4xl text-white font-mono font-bold text-center w-fit py-3 px-8 ">
        {btnText}
      </button>
    </div>
  );
}
function Sections() {
  return (
    <main>
      <ServicesSections />
      <Collection />
      <BeautySection />
      <Range />
      <Direction />
      <MailingPart />
    </main>
  );
}

function ServicesSections() {
  return (
    <div className="bg-[#F2F5FF]">
      <div className=" w-[90%] mx-auto py-7">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <Services
            name="/car.svg"
            title="Free Devilry"
            description="Lorem ipsum dolor sit amet."
          />
          <Services
            name="/open-hour-icon.svg"
            title="Support 24/7"
            description="Lorem ipsum dolor sit amet."
          />
          <Services
            name="/authentic.png"
            title="100% Authentic"
            description="Lorem ipsum dolor sit amet."
          />
        </div>
      </div>
    </div>
  );
}

function Services({ name, title, description }) {
  return (
    <div className="flex justify-center sm:mx-auto w-fit items-center gap-3">
      <img src={name}></img>
      <div>
        <h3 className="font-mono font-semibold">{title}</h3>
        <p className="font-mono font-normal">{description}</p>
      </div>
    </div>
  );
}
function Collection() {
  return (
    <div>
      <Headings
        title="Inspiration Collection"
        info="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
      />
      <div className="w-[90%] mx-auto mt-24 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 ">
          <CollectionImg path="/img1.png" />
          <CollectionImg path="/img2.png" className="relative -top-10" />
          <CollectionImg path="/img3.png" />
        </div>
      </div>
    </div>
  );
}
function Headings({ title, info }) {
  return (
    <div className="text-center my-7 text-[#333333] font-bold">
      <h1 className="text-[32px] font-mono font-bold">{title}</h1>
      <p className="text-[20px] font-mono font-normal">{info}</p>
    </div>
  );
}
function CollectionImg({ path, className = "" }) {
  return (
    <div className={className}>
      <img
        src={path}
        alt="collection images"
        className="w-full h-auto object-cover"
      />
    </div>
  );
}
function BeautySection() {
  return (
    <div className="bg-[#DFE9F4]">
      <div className="w-[90%] grid grid-cols-1 md:grid-cols-2 items-center justify-center mx-auto">
        <div className="max-w-[80%] flex flex-col gap-3 mx-auto">
          <h3 className="text-[32px] text-black font-mono font-bold">
            Beautify Your Space
          </h3>
          <p className="text-[20px] font-mono font-normal">
            Do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
            enim ad minim veniam, quis nostrud exercitation ullamco laboris.
          </p>
          <button className="bg-[#054C73] text-white rounded-4xl py-3 px-7 w-fit font-mono font-bold">
            Learn More
          </button>
        </div>

        <div>
          <img
            src="/beauty.png"
            alt="beauty girl"
            className="max-h-[570px] py-7 mx-auto"
          />
        </div>
      </div>
    </div>
  );
}
function Range() {
  return (
    <div>
      <Headings
        title="Browse The Range"
        info="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
      />
      <div className="w-[90%] mx-auto mt-24 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <RangeImg path="/img4.png" title="Dining" />
          <RangeImg path="/img5.png" title="Living" />
          <RangeImg path="/img6.png" title="Bedroom" />
        </div>
      </div>
    </div>
  );
}

function RangeImg({ path, title, info }) {
  return (
    <div className="flex flex-col text-center">
      <img
        src={path}
        alt="collection images"
        className="w-full h-auto object-cover"
      />
      <div>
        <p className="text-[24px] font-mono font-semibold text-[#333333]">
          {title}
        </p>

        {info && (
          <p className="text-[16px] text-gray-500 font-mono font-normal">
            {info}
          </p>
        )}
      </div>
    </div>
  );
}

function Direction() {
  return (
    <div className="">
      <Headings
        title="How It Works"
        info="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
      />
      <div className="w-[90%] mx-auto gap-5 justify-center mt-24 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <RangeImg
            path="/img7.png"
            title="Purchase Securely"
            info="Lorem ipsum dolor sit amet From Warehouse Lorem ipsum dolor sit amet"
          />
          <RangeImg
            path="/img8.png"
            title="Ships From Warehouse"
            info="Lorem ipsum dolor sit amet From Warehouse Lorem ipsum dolor sit amet"
          />
          <RangeImg
            path="/img9.png"
            title="Style Your Room"
            info="Lorem ipsum dolor sit amet From Warehouse Lorem ipsum dolor sit amet"
          />
        </div>
      </div>
    </div>
  );
}
function MailingPart() {
  return (
    <div className="bg-[#F2F5FF] pt-3 pb-14">
      <Headings
        title="Join Our Mailing List"
        info="Sign up to receive inspiration, product updates, and special offers from our team."
      />
      <div className="text-center">
        <Form />
      </div>
    </div>
  );
}
function Form() {
  return (
    <form className="text-center">
      <input
        type="text"
        placeholder="example@gmail.com"
        className="bg-white py-4 px-8 "
      />
      <button className="bg-[#054C73] py-4 px-6 text-white font-mono font-bold ">
        Submit
      </button>
    </form>
  );
}
function Footer() {
  return (
    <div className="bg-[#03344F]">
      <div className="w-[90%] mx-auto flex flex-col md:flex-row items-center gap-7 py-24">
        <div className="text-white flex flex-col gap-3 w-fit md:w-[30%] ">
          <h3 className="text-[24px] font-mono font-bold">Beauty Care</h3>
          <p className="text-16 font-mono font-normal">
            Do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
            enim ad minim veniam, quis nostrud exercitation ullamco laboris.
          </p>
          <h3 className="text-[24px] font-mono font-bold">Follow Us</h3>
        </div>
        <div className="w-full md:w-[70%]">
          <h4 className="text-white pb-5 font-mono font-bold">
            Instagram Shop
          </h4>
          <div className="flex flex-wrap gap-2 justify-center md:justify-start">
            <FooterImg src="/img10.jpg" />
            <FooterImg src="/img11.jpg" />
            <FooterImg src="/img12.jpg" />
            <FooterImg src="/img13.jpg" />
          </div>
        </div>
      </div>
    </div>
  );
}
function FooterImg({ src }) {
  return <img src={src} alt="footer home image-1" />;
}

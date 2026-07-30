import { H3, H4, P } from "../../../styles/Typography";

const NewSection = () => {
  return (
    <section className="bg-white py-10 ">
      <div className="px-[40px] md:px-[60px] xl:px-[160px]">
        {/* Top Border */}
        <div className="  ">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Left Content */}
            <div>
              <H3 className=" font-bold leading-tight text-[#111827] mb-6">
                Navigating Digital Excellence with AI, Cloud Solutions, and
                Strategic Innovation
              </H3>

              <div className="text-gray-900">
                <P>
                  Qcentrio is one of the leaders in developing new technologies
                  in the IT industry—artificial intelligence and machine
                  learning, advanced cloud solutions, and strategic advisory
                  services. Our collective objective toward unending innovation
                  propels our mission to convey avant-garde, pragmatic solutions
                  that do more than satisfy and often exceed our clients'
                  needs.

                  Our collective objective toward unending innovation
                  propels our mission to convey avant-garde, pragmatic solutions
                  that do more than satisfy and often exceed our clients'
                  needs.
                </P>

             
              </div>
            </div>

            {/* Right Content */}
            <div className="flex flex-col">
              <P className="text-gray-700 mb-4">
                In a changing world with the initiatives of digitization,
                Qcentrio is your partner on the way to the{" "}
                <span className="text-[#00AA72] font-semibold">
                  digital zenith through AI, cloud technologies, and inventive
                  solutions strategically.
                </span>
              </P>

              {/* Highlight Box */}
              <div className="bg-[#DDF6EE] rounded-md px-6 py-4 mb-4">
                <H4 className="text-[#00AA72]">
                  Recognized as a leader in the global marketplace
                </H4>
              </div>

              <P className="text-gray-600 mb-4">
                Qcentrio doesn't just respond to the digital era; we actively
                shape it, ensuring that our partners are market participants and
                leaders.
              </P>

              <div>
                <button className="bg-[#00AA72] hover:bg-[#009765] transition-colors duration-300 text-white font-light font-quadran px-4 py-2 rounded-md">
                  About Us
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewSection;
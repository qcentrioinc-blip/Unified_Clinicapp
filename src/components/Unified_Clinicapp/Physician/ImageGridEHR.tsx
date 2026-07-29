import { H3, P } from "../../../styles/Typography";

const ImageGridEHR = () => {
  return (
    <div className="w-full py-4">
      <div className="px-[40px] md:px-[60px] xl:px-[160px]">
        
        {/* Grid Container with tight spacing */}
        <div className="grid grid-cols-1 lg:grid-cols-13 gap-3">
          
          {/* First Row - Left Column (Doctor with Laptop) */}
          <div className="lg:col-span-8">
            <div className="relative h-48 md:h-56 lg:h-[240px] rounded-md overflow-hidden shadow-sm group">
              <img  
                src="/EHRIcons/ImageDoctor.webp"
                alt="Doctor working on laptop"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
          </div>

          {/* First Row - Right Column ("For Clinicians" Card) */}
          <div className="lg:col-span-5">
            <div className="relative rounded-md bg-[#FFFFFF] border border-[#56644A] h-full min-h-[180px] lg:h-[240px] p-5 md:p-6 flex flex-col justify-center shadow-sm">
              <div>
                <H3 className="text-gray-900 inline-block pb-1.5 border-b border-gray-400 w-full max-w-[200px]">
                  For Clinicians
                </H3>

                <P className=" text-gray-800 mt-3 max-w-xs">
                  Designed with physician input to streamline your daily workflow,
                  reduce documentation burden, and support clinical excellence.
                </P>
              </div>
            </div>
          </div>

          {/* Second Row - Left Column (Reduces Administrative Burden) */}
          <div className="lg:col-span-5">
            <div className="relative h-48 md:h-56 lg:h-[220px] bg-[#00AA72] rounded-md overflow-hidden shadow-sm p-5 md:p-6 flex flex-col justify-between">
              <div className="flex justify-center items-center">
                <img src="/ReduceAdmin.svg" alt="reduce" className="w-10 h-10 md:w-20 md:h-20" />
              </div>

              <div>
                <H3 className="text-white  mb-1 max-w-[400px]">
                  Reduces Administrative Burden
                </H3>
                <P className="text-white max-w-[200px]">
                  Automates coding and billing tasks integrated from your clinical notes.
                </P>
              </div>
            </div>
          </div>

          {/* Second Row - Right Column (Supports Smarter Decisions) */}
          <div className="lg:col-span-8">
            <div className="relative h-48 md:h-56 lg:h-[220px] bg-[#D3D3D3] flex flex-row rounded-md overflow-hidden shadow-sm group">
              {/* Text overlay */}
              <div className="absolute bottom-5 left-5 md:left-6 z-10 pr-6">
                <H3 className=" text-black mb-1 max-w-[400px]">
                  Supports Smarter Decisions
                </H3>
                <P className="max-w-[200px] text-black ">
                  Provides real-time alerts and patient history in one view.
                </P>
              </div>

              <img
                src="/EHRIcons/LadyDoctor.webp"
                alt="Female doctor with laptop"
                className="w-full hidden md:block h-full absolute -bottom-4 px-12 md:-right-12 lg:-right-48 object-contain scale-105 transition-transform duration-500 group-hover:scale-110"
              />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ImageGridEHR;

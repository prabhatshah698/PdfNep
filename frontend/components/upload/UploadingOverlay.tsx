"use client";

type Props = {
    progress:number;
};

export default function UploadingOverlay({
    progress,
}:Props){

    return(

        <div
            className="
            fixed
            inset-0
            bg-black/40
            z-[9999]
            flex
            items-center
            justify-center
            "
        >

            <div
                className="
                bg-white
                rounded-2xl
                shadow-xl
                w-[420px]
                p-8
                "
            >

                <h2 className="text-2xl font-bold text-center">
                    Uploading PDF
                </h2>

                <p className="text-gray-500 text-center mt-2">
                    Please wait...
                </p>

                <div className="mt-8 h-3 bg-gray-200 rounded-full overflow-hidden">

                    <div
                        className="h-full bg-emerald-600 transition-all duration-300"
                        style={{
                            width:`${progress}%`
                        }}
                    />

                </div>

                <p className="text-center mt-4 font-semibold">
                    {progress}%
                </p>

            </div>

        </div>

    );

}
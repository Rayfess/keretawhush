import React from "react";

const Feature = () => {
  return (
    <div
      id="feature"
      className="bg-base-100 min-h-screen relative flex flex-col justify-center items-center text-center overflow-hidden my-10"
    >
      <h1 className="text-4xl/snug md:text-5xl/snug">
        Why Choose <span className="font-bold">Lenwy ?</span>
      </h1>
      <p className="md:max-w-xl max-w-sm md:text-md mt-5">
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Hic iusto
        animi officia consequuntur. Molestiae recusandae porro architecto
        doloribus quia dolore ea. Repellendus totam reiciendis, modi animi
        commodi aspernatur blanditiis soluta.
      </p>

      <div className="container flex gap-8 justify-center items-center mt-10 flex-col md:flex-row">
        <div className="card w-96 bg-base-200 card-md shadow-sm">
          <div className="card-body flex items-center justify-center">
            <div className="avatar">
              <div className="w-24 rounded-full">
                <img src="https://img.daisyui.com/images/profile/demo/yellingcat@192.webp" />
              </div>
            </div>
            <h2 className="card-title">Feature 1</h2>
            <p>
              Lorem ipsum, dolor sit amet consectetur adipisicing elit.
              Asperiores voluptate ipsa deleniti sapiente nihil quam hic facilis
              necessitatibus ad itaque.
            </p>
          </div>
        </div>
        <div className="card w-96 bg-base-200 card-md shadow-sm">
          <div className="card-body flex items-center justify-center">
            <div className="avatar">
              <div className="w-24 rounded-full">
                <img src="https://img.daisyui.com/images/profile/demo/yellingcat@192.webp" />
              </div>
            </div>
            <h2 className="card-title">Feature 2</h2>
            <p>
              Lorem ipsum, dolor sit amet consectetur adipisicing elit.
              Asperiores voluptate ipsa deleniti sapiente nihil quam hic facilis
              necessitatibus ad itaque.
            </p>
          </div>
        </div>
        <div className="card w-96 bg-base-200 card-md shadow-sm">
          <div className="card-body flex items-center justify-center">
            <div className="avatar">
              <div className="w-24 rounded-full">
                <img src="https://img.daisyui.com/images/profile/demo/yellingcat@192.webp" />
              </div>
            </div>
            <h2 className="card-title">Feature 3</h2>
            <p>
              Lorem ipsum, dolor sit amet consectetur adipisicing elit.
              Asperiores voluptate ipsa deleniti sapiente nihil quam hic facilis
              necessitatibus ad itaque.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Feature;

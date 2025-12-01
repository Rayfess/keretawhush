import React from "react";

const Docs = () => {
  return (
    <div
      id="docs"
      className="bg-base-200 min-h-screen relative flex flex-col justify-center items-center text-center overflow-hidden"
    >
      <div className="card md:max-w-2xl max-w-sm bg-base-100 card-md shadow-sm">
        <div className="card-body flex items-center justify-center rounded-xl glass">
          <h2 className="card-title text-4xl my-4 text-center">
            Ready to Explore Awesomness ?
          </h2>
          <p className="mb-4 max-w-sm md:max-w-2xl">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Tempora
            non cum illum aliquid fugit eius commodi laboriosam incidunt eveniet
            iste, est odio, ratione maiores quidem voluptates recusandae animi
            perferendis saepe?
          </p>
          <div className="flex gap-4 flex-col md:flex-row">
            <button className="btn btn-neutral rounded-md px-8">
              Get Started →
            </button>
            <button className="btn btn-outline  rounded-md px-8">
              View Documentation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Docs;

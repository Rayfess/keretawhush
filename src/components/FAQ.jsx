import React from "react";

const FAQ = () => {
  return (
    <div
      id="faq"
      className="bg-base-100 min-h-screen relative flex flex-col justify-center items-center text-center overflow-hidden"
    >
      <div className="container max-w-2xl flex flex-col gap-2 items-center">
        <h1 className="lg:text-5xl/snug text-4xl/snug font-black">
          Frequently Asked Question
        </h1>
        <p className="md:max-w-xl max-w-sm text-sm md:text-md mb-5">
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nobis
          dolores omnis corporis at optio molestias aspernatur facilis
          laudantium dolore neque!
        </p>

        <div className="max-w-sm md:max-w-xl space-y-2">
          <div className="collapse collapse-plus bg-base-100 border border-base-300">
            <input type="radio" name="my-accordion-3" defaultChecked />
            <div className="collapse-title font-semibold">
              How do I create an account?
            </div>
            <div className="collapse-content text-sm">
              Click the "Sign Up" button in the top right corner and follow the
              registration process.
            </div>
          </div>
          <div className="collapse collapse-plus bg-base-100 border border-base-300">
            <input type="radio" name="my-accordion-3" />
            <div className="collapse-title font-semibold">
              I forgot my password. What should I do?
            </div>
            <div className="collapse-content text-sm">
              Click on "Forgot Password" on the login page and follow the
              instructions sent to your email.
            </div>
          </div>
          <div className="collapse collapse-plus bg-base-100 border border-base-300">
            <input type="radio" name="my-accordion-3" />
            <div className="collapse-title font-semibold">
              How do I update my profile information?
            </div>
            <div className="collapse-content text-sm">
              Go to "My Account" settings and select "Edit Profile" to make
              changes.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQ;

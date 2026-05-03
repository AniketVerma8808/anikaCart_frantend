const Newsletter = () => {
  return (
    <section className="bg-secondary py-14 md:py-20 px-3 md:px-4">

      <div className="max-w-4xl mx-auto text-center">

        {/* Title */}
        <h2 className="font-heading text-primary text-2xl md:text-3xl font-semibold">
          Subscribe to our Newsletter
        </h2>

        {/* Subtitle */}
        <p className="text-light mt-3 text-sm md:text-base max-w-xl mx-auto">
          Get updates on new arrivals, exclusive deals, and offers directly in your inbox.
        </p>

        {/* Input Box */}
        <div className="mt-8 flex flex-col sm:flex-row items-stretch max-w-xl mx-auto shadow-soft rounded-lg overflow-hidden">

          <input
            type="email"
            placeholder="Enter your email address"
            className="input rounded-none border-0 flex-1"
          />

          <button className="btn btn-primary rounded-none">
            Subscribe
          </button>

        </div>

        {/* Note */}
        <p className="text-light text-xs mt-4">
          No spam. Unsubscribe anytime.
        </p>

      </div>

    </section>
  );
};

export default Newsletter;
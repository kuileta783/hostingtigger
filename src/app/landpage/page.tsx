export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">
          Welcome to My Product Landing Page
        </h1>
        
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          Discover the Next Generation of Exciting Products
        </h2>
        
        <p className="text-lg text-gray-700 mb-8 leading-relaxed">
          Are you ready to experience the latest and greatest in innovative solutions? Look no further! 
          I am proud to introduce a range of cutting-edge products designed to enhance your life and 
          exceed your expectations. From smart gadgets to eco-friendly alternatives, I have everything 
          you need to stay ahead of the curve.
        </p>

        <div className="mb-8">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">
            Explore My Product Categories:
          </h3>
          <ul className="space-y-4 text-gray-700">
            <li>
              <strong className="text-gray-900">Smart Home:</strong> Transform your living space with my 
              state-of-the-art smart home devices. Control your lights, security systems, and appliances 
              with ease, creating a connected and convenient home environment.
            </li>
            <li>
              <strong className="text-gray-900">Health & Fitness:</strong> Take charge of your well-being 
              with my advanced health and fitness products. Monitor your activity, track your progress, 
              and achieve your goals with the help of my smart wearables and fitness accessories.
            </li>
            <li>
              <strong className="text-gray-900">Eco-Friendly Solutions:</strong> Join the movement towards 
              sustainability with my eco-friendly solutions. From energy-saving devices to reusable products, 
              I offer a range of options to help you reduce your carbon footprint and make a positive 
              impact on the environment.
            </li>
            <li>
              <strong className="text-gray-900">Cutting-Edge Electronics:</strong> Discover the latest in 
              electronics with my high-performance devices. From smartphones to tablets, laptops to audio 
              systems, my products are designed to deliver superior functionality and an immersive experience.
            </li>
          </ul>
        </div>

        <div className="mb-8">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">
            Why Choose Me?
          </h3>
          <ul className="space-y-4 text-gray-700">
            <li>
              <strong className="text-gray-900">Quality and Reliability:</strong> I am committed to providing 
              products of the highest quality. Each item has undergone rigorous testing to ensure durability, 
              performance, and customer satisfaction.
            </li>
            <li>
              <strong className="text-gray-900">Innovation and Technology:</strong> I stay at the forefront 
              of technological advancements, constantly seeking out the most innovative solutions to bring 
              you products that enhance your daily life.
            </li>
            <li>
              <strong className="text-gray-900">Customer Satisfaction:</strong> Your satisfaction is my top 
              priority. I offer exceptional customer service and a hassle-free return policy, ensuring that 
              your experience with me is always positive.
            </li>
          </ul>
        </div>

        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          Experience the Future Today!
        </h2>
        
        <p className="text-lg text-gray-700 leading-relaxed">
          Shop now and be among the first to embrace the future of technology and convenience. 
          Browse through my product catalog, read user reviews, and make informed decisions. 
          Transform your life with my exceptional range of products. :)
        </p>
      </div>
    </div>
  );
}

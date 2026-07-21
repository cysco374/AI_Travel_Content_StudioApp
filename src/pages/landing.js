// Import base Tailwind styles
import './globals.css';

// Landing page component
function LandingPage() {
  return (
    <div class="flex flex-col h-screen w-full bg-[#F8F7F2] text-[#333333] p-8">
      <!-- Hero Section -->
      <div class="max-w-7xl mx-auto py-24\">
        <div class="text-center">
          <h1 class="text-4xl font-bold text-[#FF6B35] mb-4">AI Travel Content Studio</h1>
          <p class="text-2xl font-semibold mb-12">Transform any destination into a complete content suite in seconds</p>
        </div>
      </div>

      <!-- Features Section -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-12\">
        {features.map((feature) => (
          <div key={feature.id} class="bg-white rounded-lg shadow-md hover:shadow-md py-6 px-8 text-[#333333]">
            <div class="flex flex-col mb-4">
              <p class="text-2xl font-semibold mb-2">{feature.name}</p>
              <p class="text-md text-gray-600 mb-2">{feature.description}</p>
            </div>
            <a href="#" class="btn-primary w-full">See in Action</a>
          </div>
        ))}
      </div>

      <!-- Pricing Section -->
      <div class="max-w-7xl mx-auto py-24 text-center">
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-12\">
          {pricing.map((tier) => (
            <div key={tier.name} class="bg-[#FFE6E0] rounded-xl shadow-md hover:shadow-lg py-8 px-10 flex flex-col\">
              <div class="flex items-center mb-4">
                <span class="text-[24px] text-[#004E89] text-center mr-4">{tier.name}</span>
                <span class="text-[#FF6B35] text-center text-[48px] font-bold">{tier.price}/month</span>
              </div>
              <ul class="mt-4 text-gray-600">
                {tier.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <a href="#" class="btn-primary margin-top-4 w-full">Start Free Trial</a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default LandingPage;
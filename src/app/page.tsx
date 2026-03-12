import Image from 'next/image';
import CountdownTimer from '@/components/CountdownTimer';
import RegistrationForm from '@/components/RegistrationForm';

export default function Home() {
  return (
    <main className="min-h-dvh lg:h-[143dvh] flex items-center justify-center p-3 md:p-6 lg:p-8 relative">
      {/* Background Image */}
      <div className="fixed inset-0 -z-10">
        <Image
          src="/bg.png"
          alt=""
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
      </div>
      {/* Voucher Container */}
      <div className="voucher-cutout animate-scale-in max-w-[1200px] w-full lg:max-h-[calc(143dvh-4rem)] bg-white rounded-2xl shadow-luxury lg:overflow-hidden flex flex-col lg:flex-row relative">

        {/* Left Side: Promo Image */}
        <div className="lg:w-[45%] relative bg-[#F5EDD6] flex items-center justify-center lg:min-h-0 animate-fade-in-left">
          <Image
            src="/promo.png"
            alt="Chương trình khuyến mãi Replus"
            width={800}
            height={1200}
            className="w-full h-full object-contain"
            priority
            sizes="(max-width: 1024px) 100vw, 45vw"
          />
        </div>

        {/* Divider Line (Desktop) */}
        <div className="voucher-divider" />

        {/* Right Side: Form */}
        <div className="lg:w-[55%] p-5 md:p-7 lg:p-8 flex flex-col justify-center bg-white overflow-y-auto animate-fade-in-right">
          <div className="max-w-md mx-auto w-full stagger-children">
            {/* Form Header */}
            <div className="text-center mb-4 lg:mb-5">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1 tracking-tight">
                ĐĂNG KÝ NGAY
              </h2>
              <p className="text-gray-500 text-sm">
                Điền thông tin để nhận ưu đãi độc quyền
              </p>
            </div>

            {/* Countdown */}
            <div className="mb-4 lg:mb-5">
              <p className="text-center text-xs text-gray-400 uppercase tracking-wider mb-2">
                Ưu đãi kết thúc sau
              </p>
              <CountdownTimer />
            </div>

            {/* Registration Form */}
            <RegistrationForm />

            {/* Contact Links */}
            <div className="mt-4 flex justify-center gap-3">
              <a
                href="https://zalo.me/4516512193308796559?fbclid=IwAR3mbxL9OTERmAeNqpwBqnMqAFQ18a4oeJ6kA2loKK8QZzoGdKpnSOXczHs"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-btn flex items-center gap-2 px-4 py-2 bg-[#0068FF] text-white rounded-lg text-sm font-medium"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.49 10.272v-.45h1.347v6.322h-.77a.576.576 0 0 1-.577-.573v.001a3.27 3.27 0 0 1-1.938.632a3.284 3.284 0 0 1-3.284-3.282a3.284 3.284 0 0 1 3.284-3.282a3.27 3.27 0 0 1 1.937.632zM6.919 7.79v.205c0 .382-.051.694-.3 1.06l-.03.034a8 8 0 0 0-.242.285L2.024 14.8h4.895v.768a.576.576 0 0 1-.577.576H0v-.362c0-.443.11-.641.25-.847L4.858 9.23H.192V7.79zm8.551 8.354a.48.48 0 0 1-.48-.48V7.79h1.441v8.354zM20.693 9.6a3.306 3.306 0 1 1 .002 6.612a3.306 3.306 0 0 1-.002-6.612m-10.14 5.253a1.932 1.932 0 1 0 0-3.863a1.932 1.932 0 0 0 0 3.863m10.14-.003a1.945 1.945 0 1 0 0-3.89a1.945 1.945 0 0 0 0 3.89"/>
                </svg>
                Zalo
              </a>
              <a
                href="https://www.facebook.com/dichvuvanphongreplus"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-btn flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#0084FF] to-[#0073E6] text-white rounded-lg text-sm font-medium"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="-2 -2 24 24" fill="currentColor">
                  <path d="M3.683 16.418C1.436 14.722 0 12.14 0 9.248C0 4.14 4.477 0 10 0s10 4.14 10 9.248s-4.477 9.248-10 9.248a10.8 10.8 0 0 1-2.96-.412l-3.357 1.891zm5.25-9.703l-5.394 5.66l4.908-2.67l2.565 2.67l5.362-5.66l-4.853 2.622l-2.589-2.622z"/>
                </svg>
                Messenger
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

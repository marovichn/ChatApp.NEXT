import { Container } from "react-bootstrap";
import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className='bg-white text-lime-500 py-6 border-t-2 border-lime-500'>
      <Container>
        <div className='flex justify-between items-center'>
          <h1 className='text-[60px] font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-lime-400/60 to-green-600/60 md:text-[120px] mb-5 '>
            Sendio
          </h1>
          <div className='space-x-4'></div>
          <div className='space-x-4'>
            <a href='https://www.facebook.com/' className='hover:text-blue-400'>
              <Facebook size={24} />
            </a>
            <a href='https://twitter.com/' className='hover:text-blue-400'>
              <Twitter size={24} />
            </a>
            <a href='https://www.instagram.com/' className='hover:text-red-500'>
              <Instagram size={24} />
            </a>
            <a href='https://linkedin.com/' className='hover:text-blue-800'>
              <Linkedin size={24} />
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;

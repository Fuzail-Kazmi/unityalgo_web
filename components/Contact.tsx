'use client'
import { useState } from 'react';
import { Mail, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import toast from 'react-hot-toast';

export function Contact() {
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        toast.success('Message sent successfully! We will get back to you soon.');
        setFormData({
          first_name: '',
          last_name: '',
          email: '',
          phone: '',
          message: ''
        });
      } else {
        toast.error('Failed to send message. Please try again.');
      }
    } catch (error) {
      console.error('Error sending message:', error);
      toast.error('An error occurred. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };




  return (
    <section id="contact" className="py-24 bg-white">
      <div className="container mx-auto px-2 md:px-4">

        <div className='md:flex md:gap-6 '>
          <div className='mb-16 md:mb-0 flex-auto' >
            <div className='mb-6 max-w-[600px]'>
              <h1 className='text-2xl md:text-3xl font-bold mb-2'>
                Let&apos;s Build Something Great Together
              </h1>
              <p className='text-sm'>
                HavHave an idea or project in mind? Reach out today — our team is ready to help turn your vision into reality. From concept to execution, we collaborate closely to understand your goals, craft tailored solutions, and deliver results that truly make an impact. Let’s work together to build something remarkable.
              </p>
            </div>
            <div >
              <div className='flex gap-2 items-center mb-4'>
                <Mail className='size-5 text-gray-600' />
                <a href='mailto:info@unityalgo.com' className='text-sm'>info@unityalgo.com</a>
              </div>

              <div className='flex gap-2 items-center'>
                <Phone className='size-5  text-gray-600' />
                <a href='tel:+1234567890' className='text-sm'>+92 317 244595</a>
              </div>
            </div>
          </div>

          <div className='flex-auto max-w-[500px]'>
            <form onSubmit={handleSubmit}>
              <div className='md:flex md:gap-2 mb-4'>

                <div className='basis-full mb-4 md:mb-0'>
                  <label htmlFor="first_name" className='text-sm font-medium block mb-1'>
                    First Name
                  </label>
                  <Input
                    id="first_name"
                    className='border text-sm px-2 py-1'
                    value={formData.first_name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className='basis-full'>
                  <label htmlFor="last_name" className='text-sm font-medium block mb-1'>
                    Last Name
                  </label>
                  <Input
                    id="last_name"
                    className='border text-sm px-2 py-1'
                    value={formData.last_name}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>


              <div className='mb-4'>
                <label htmlFor="email" className='text-sm font-medium block mb-1'>
                  Email
                </label>
                <Input
                  id="email"
                  className='border text-sm px-2 py-1'
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className='mb-4'>
                <label htmlFor="phone" className='text-sm font-medium block mb-1'>
                  Phone Number
                </label>
                <Input
                  id="phone"
                  className='border text-sm px-2 py-1'
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className='mb-4'>
                <label htmlFor="message" className='text-sm font-medium block mb-1'>
                  Message
                </label>
                <textarea
                  id='message'
                  className='border text-sm px-2 py-1 w-full h-32 rounded-md'
                  placeholder='Your message here...'
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <Button className='w-full' type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </Button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}

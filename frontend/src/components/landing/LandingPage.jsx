import { Box } from '@chakra-ui/react'
import Navbar from './Navbar'
import Hero from './Hero'
import Features from './Features'
import About from './About'
import Footer from './Footer'

export default function LandingPage() {
    return (
        <Box bg="#0a0a14" minH="100vh">
            <Navbar />
            <Hero />
            <Features />
            <About />
            <Footer />
        </Box>
    )
}

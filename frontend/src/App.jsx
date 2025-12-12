import { useAuth } from '@clerk/clerk-react'
import { Box, Spinner, Center, Text, VStack } from '@chakra-ui/react'
import VideoPlayer from './components/VideoPlayer'
import LandingPage from './components/landing/LandingPage'

function App() {
  const { isSignedIn, isLoaded } = useAuth()

  // Show loading state while Clerk is initializing
  if (!isLoaded) {
    return (
      <Center minH="100vh" bg="#0a0a14">
        <VStack gap={4}>
          <Spinner size="xl" color="purple.500" thickness="4px" />
          <Text color="whiteAlpha.600">Loading...</Text>
        </VStack>
      </Center>
    )
  }

  // If signed in, show the video player
  // Otherwise, show the landing page
  return isSignedIn ? <VideoPlayer /> : <LandingPage />
}

export default App

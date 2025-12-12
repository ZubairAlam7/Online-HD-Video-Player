import { Box, Container, Heading, Text, VStack, HStack, Button } from '@chakra-ui/react'
import { SignInButton, SignUpButton } from '@clerk/clerk-react'
import { motion } from 'framer-motion'

const MotionBox = motion.create(Box)
const MotionHeading = motion.create(Heading)
const MotionText = motion.create(Text)

export default function Hero() {
    return (
        <Box
            minH="100vh"
            bg="#0a0a14"
            position="relative"
            overflow="hidden"
            display="flex"
            alignItems="center"
            pt={{ base: 20, md: 0 }}
        >
            {/* Animated Background Elements */}
            <Box
                position="absolute"
                inset={0}
                bg="radial-gradient(ellipse 80% 80% at 50% -20%, rgba(102, 126, 234, 0.15), transparent)"
            />
            <MotionBox
                position="absolute"
                top={{ base: '10%', md: '15%' }}
                left={{ base: '5%', md: '10%' }}
                w={{ base: '200px', md: '350px' }}
                h={{ base: '200px', md: '350px' }}
                bg="linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
                borderRadius="full"
                filter="blur(100px)"
                opacity={0.25}
                animate={{
                    scale: [1, 1.15, 1],
                    opacity: [0.25, 0.35, 0.25],
                }}
                transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
            />
            <MotionBox
                position="absolute"
                bottom={{ base: '10%', md: '15%' }}
                right={{ base: '5%', md: '10%' }}
                w={{ base: '250px', md: '400px' }}
                h={{ base: '250px', md: '400px' }}
                bg="linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
                borderRadius="full"
                filter="blur(120px)"
                opacity={0.15}
                animate={{
                    scale: [1.1, 1, 1.1],
                    opacity: [0.15, 0.25, 0.15],
                }}
                transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
            />

            <Container maxW="1200px" position="relative" zIndex={1} px={{ base: 4, md: 6, lg: 8 }}>
                <VStack gap={{ base: 6, md: 8 }} textAlign="center">
                    {/* Badge */}
                    <MotionBox
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <Box
                            display="inline-flex"
                            px={{ base: 3, md: 4 }}
                            py={2}
                            bg="rgba(102, 126, 234, 0.1)"
                            borderRadius="full"
                            border="1px solid"
                            borderColor="rgba(102, 126, 234, 0.3)"
                        >
                            <Text fontSize={{ base: 'xs', md: 'sm' }} color="purple.300" fontWeight="medium">
                                ✨ Free & Open Source Video Player
                            </Text>
                        </Box>
                    </MotionBox>

                    {/* Main Heading */}
                    <MotionHeading
                        as="h1"
                        fontSize={{ base: '3xl', sm: '4xl', md: '5xl', lg: '6xl' }}
                        fontWeight="extrabold"
                        color="white"
                        lineHeight={{ base: '1.2', md: '1.1' }}
                        maxW="900px"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        Stream Videos in{' '}
                        <Text
                            as="span"
                            bgGradient="to-r"
                            gradientFrom="#667eea"
                            gradientVia="#a855f7"
                            gradientTo="#ec4899"
                            bgClip="text"
                        >
                            Crystal Clear HD
                        </Text>
                    </MotionHeading>

                    {/* Subtitle */}
                    <MotionText
                        fontSize={{ base: 'md', md: 'lg', lg: 'xl' }}
                        color="whiteAlpha.700"
                        maxW="650px"
                        lineHeight="1.7"
                        px={{ base: 2, md: 0 }}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    >
                        Experience seamless video playback with HLS streaming, YouTube integration,
                        custom playlists, and professional controls. Your premium video experience starts here.
                    </MotionText>

                    {/* CTA Buttons */}
                    <MotionBox
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                    >
                        <HStack
                            gap={{ base: 3, md: 4 }}
                            flexWrap="wrap"
                            justify="center"
                            flexDirection={{ base: 'column', sm: 'row' }}
                            w={{ base: 'full', sm: 'auto' }}
                        >
                            <SignUpButton mode="modal">
                                <Button
                                    size={{ base: 'md', md: 'lg' }}
                                    bg="linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
                                    color="white"
                                    px={{ base: 6, md: 8 }}
                                    py={{ base: 5, md: 6 }}
                                    fontSize={{ base: 'md', md: 'lg' }}
                                    fontWeight="semibold"
                                    w={{ base: 'full', sm: 'auto' }}
                                    _hover={{
                                        opacity: 0.95,
                                        transform: 'translateY(-3px)',
                                        boxShadow: '0 20px 40px rgba(102, 126, 234, 0.4)'
                                    }}
                                    transition="all 0.3s"
                                    boxShadow="0 8px 30px rgba(102, 126, 234, 0.3)"
                                >
                                    Start Watching Free
                                </Button>
                            </SignUpButton>
                            <SignInButton mode="modal">
                                <Button
                                    size={{ base: 'md', md: 'lg' }}
                                    variant="outline"
                                    color="white"
                                    borderColor="whiteAlpha.300"
                                    px={{ base: 6, md: 8 }}
                                    py={{ base: 5, md: 6 }}
                                    fontSize={{ base: 'md', md: 'lg' }}
                                    fontWeight="medium"
                                    w={{ base: 'full', sm: 'auto' }}
                                    _hover={{
                                        bg: 'whiteAlpha.100',
                                        borderColor: 'whiteAlpha.500',
                                        transform: 'translateY(-2px)'
                                    }}
                                    transition="all 0.3s"
                                >
                                    Sign In
                                </Button>
                            </SignInButton>
                        </HStack>
                    </MotionBox>

                    {/* Stats */}
                    <MotionBox
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 1 }}
                        pt={{ base: 8, md: 12 }}
                    >
                        <HStack
                            gap={{ base: 6, md: 12, lg: 16 }}
                            flexWrap="wrap"
                            justify="center"
                            divider={
                                <Box
                                    h={8}
                                    w="1px"
                                    bg="whiteAlpha.200"
                                    display={{ base: 'none', md: 'block' }}
                                />
                            }
                        >
                            {[
                                { value: 'HLS', label: 'Streaming' },
                                { value: 'YouTube', label: 'Support' },
                                { value: '4K', label: 'Quality' },
                            ].map((stat) => (
                                <VStack key={stat.label} gap={1}>
                                    <Text
                                        fontSize={{ base: 'xl', md: '2xl' }}
                                        fontWeight="bold"
                                        color="white"
                                        bgGradient="to-r"
                                        gradientFrom="gray.100"
                                        gradientTo="gray.300"
                                        bgClip="text"
                                    >
                                        {stat.value}
                                    </Text>
                                    <Text fontSize={{ base: 'xs', md: 'sm' }} color="whiteAlpha.500" fontWeight="medium">
                                        {stat.label}
                                    </Text>
                                </VStack>
                            ))}
                        </HStack>
                    </MotionBox>
                </VStack>
            </Container>
        </Box>
    )
}

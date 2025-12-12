import { Box, Container, Heading, Text, SimpleGrid, VStack, Icon } from '@chakra-ui/react'
import { motion } from 'framer-motion'
import { FaPlay, FaYoutube, FaList, FaCog, FaExpand, FaClosedCaptioning } from 'react-icons/fa'

const MotionBox = motion.create(Box)

const features = [
    {
        icon: FaPlay,
        title: 'HLS Streaming',
        description: 'Adaptive bitrate streaming for smooth playback on any connection.',
        gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    },
    {
        icon: FaYoutube,
        title: 'YouTube Integration',
        description: 'Play YouTube videos directly with full controls and quality options.',
        gradient: 'linear-gradient(135deg, #FF0000 0%, #cc0000 100%)',
    },
    {
        icon: FaList,
        title: 'Smart Playlists',
        description: 'Create and manage video playlists with intuitive controls.',
        gradient: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
    },
    {
        icon: FaCog,
        title: 'Advanced Controls',
        description: 'Speed control, keyboard shortcuts, and customizable settings.',
        gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    },
    {
        icon: FaExpand,
        title: 'Fullscreen Mode',
        description: 'Immersive viewing with auto-hiding controls.',
        gradient: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
    },
    {
        icon: FaClosedCaptioning,
        title: 'Subtitle Support',
        description: 'Upload and display subtitles with custom styling.',
        gradient: 'linear-gradient(135deg, #ec4899 0%, #be185d 100%)',
    },
]

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
        },
    },
}

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export default function Features() {
    return (
        <Box py={{ base: 16, md: 24 }} bg="#0d0d1a">
            <Container maxW="1200px" px={{ base: 4, md: 6, lg: 8 }}>
                <VStack gap={{ base: 12, md: 16 }}>
                    {/* Section Header */}
                    <VStack gap={4} textAlign="center" maxW="600px">
                        <Text
                            fontSize="sm"
                            fontWeight="semibold"
                            color="purple.400"
                            textTransform="uppercase"
                            letterSpacing="wider"
                        >
                            Features
                        </Text>
                        <Heading
                            as="h2"
                            fontSize={{ base: '2xl', md: '3xl', lg: '4xl' }}
                            fontWeight="bold"
                            color="white"
                            lineHeight="1.2"
                        >
                            Everything You Need
                        </Heading>
                        <Text fontSize={{ base: 'md', md: 'lg' }} color="whiteAlpha.600" lineHeight="1.7">
                            A complete video player with professional-grade features
                        </Text>
                    </VStack>

                    {/* Features Grid */}
                    <MotionBox
                        as={SimpleGrid}
                        columns={{ base: 1, md: 2, lg: 3 }}
                        gap={{ base: 4, md: 6, lg: 8 }}
                        w="full"
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                    >
                        {features.map((feature) => (
                            <MotionBox
                                key={feature.title}
                                variants={itemVariants}
                                p={{ base: 6, md: 8 }}
                                bg="rgba(255, 255, 255, 0.02)"
                                borderRadius="2xl"
                                border="1px solid"
                                borderColor="whiteAlpha.100"
                                _hover={{
                                    bg: 'rgba(255, 255, 255, 0.05)',
                                    borderColor: 'whiteAlpha.200',
                                    transform: 'translateY(-4px)',
                                }}
                                transition="all 0.3s"
                                cursor="default"
                            >
                                <VStack align="start" gap={4}>
                                    <Box
                                        p={3}
                                        bg={feature.gradient}
                                        borderRadius="xl"
                                        boxShadow={`0 4px 20px ${feature.gradient.includes('#667eea') ? 'rgba(102, 126, 234, 0.3)' : 'rgba(0,0,0,0.2)'}`}
                                    >
                                        <Icon
                                            as={feature.icon}
                                            boxSize={{ base: 5, md: 6 }}
                                            color="white"
                                        />
                                    </Box>
                                    <Heading
                                        as="h3"
                                        fontSize={{ base: 'lg', md: 'xl' }}
                                        fontWeight="semibold"
                                        color="white"
                                    >
                                        {feature.title}
                                    </Heading>
                                    <Text
                                        color="whiteAlpha.600"
                                        fontSize={{ base: 'sm', md: 'md' }}
                                        lineHeight="1.6"
                                    >
                                        {feature.description}
                                    </Text>
                                </VStack>
                            </MotionBox>
                        ))}
                    </MotionBox>
                </VStack>
            </Container>
        </Box>
    )
}

import { Box, Container, Heading, Text, VStack, HStack } from '@chakra-ui/react'
import { motion } from 'framer-motion'
import { FaCheck } from 'react-icons/fa'

const MotionBox = motion.create(Box)

const highlights = [
    'Support for multiple video formats',
    'Responsive design for all devices',
    'Keyboard shortcuts for power users',
    'Dark and light theme support',
]

export default function About() {
    return (
        <Box py={{ base: 16, md: 24 }} bg="linear-gradient(180deg, #0d0d1a 0%, #1a1a2e 100%)">
            <Container maxW="1200px" px={{ base: 4, md: 6, lg: 8 }}>
                <HStack
                    gap={{ base: 10, lg: 16 }}
                    flexDirection={{ base: 'column', lg: 'row' }}
                    align="center"
                >
                    {/* Visual */}
                    <MotionBox
                        flex={1}
                        w="full"
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <Box
                            position="relative"
                            borderRadius="2xl"
                            overflow="hidden"
                            bg="linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
                            p="2px"
                        >
                            <Box
                                bg="#1a1a2e"
                                borderRadius="2xl"
                                p={{ base: 8, md: 12 }}
                                minH={{ base: '250px', md: '320px' }}
                                display="flex"
                                alignItems="center"
                                justifyContent="center"
                            >
                                <VStack gap={4}>
                                    <Box
                                        w={{ base: 16, md: 20 }}
                                        h={{ base: 16, md: 20 }}
                                        bg="linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
                                        borderRadius="2xl"
                                        display="flex"
                                        alignItems="center"
                                        justifyContent="center"
                                        boxShadow="0 8px 30px rgba(102, 126, 234, 0.4)"
                                    >
                                        <Text fontSize={{ base: '3xl', md: '4xl' }}>▶</Text>
                                    </Box>
                                    <Text
                                        color="whiteAlpha.600"
                                        fontSize={{ base: 'md', md: 'lg' }}
                                        fontWeight="medium"
                                    >
                                        HD Player Preview
                                    </Text>
                                </VStack>
                            </Box>
                        </Box>
                    </MotionBox>

                    {/* Content */}
                    <MotionBox
                        flex={1}
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <VStack align={{ base: 'center', lg: 'start' }} gap={6} textAlign={{ base: 'center', lg: 'left' }}>
                            <Text
                                fontSize="sm"
                                fontWeight="semibold"
                                color="purple.400"
                                textTransform="uppercase"
                                letterSpacing="wider"
                            >
                                About HD Player
                            </Text>
                            <Heading
                                as="h2"
                                fontSize={{ base: '2xl', md: '3xl', lg: '4xl' }}
                                fontWeight="bold"
                                color="white"
                                lineHeight="1.2"
                            >
                                Built for the Modern Web
                            </Heading>
                            <Text
                                fontSize={{ base: 'md', md: 'lg' }}
                                color="whiteAlpha.700"
                                lineHeight="1.8"
                                maxW="500px"
                            >
                                HD Player is a powerful, open-source video player built with React.
                                It supports HLS adaptive streaming, YouTube integration, custom playlists,
                                and beautiful themes.
                            </Text>
                            <VStack
                                align={{ base: 'center', lg: 'start' }}
                                gap={3}
                                pt={4}
                                w="full"
                            >
                                {highlights.map((item) => (
                                    <HStack key={item} gap={3}>
                                        <Box
                                            w={5}
                                            h={5}
                                            bg="linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
                                            borderRadius="full"
                                            display="flex"
                                            alignItems="center"
                                            justifyContent="center"
                                            flexShrink={0}
                                        >
                                            <FaCheck size={10} color="white" />
                                        </Box>
                                        <Text color="whiteAlpha.800" fontSize={{ base: 'sm', md: 'md' }}>
                                            {item}
                                        </Text>
                                    </HStack>
                                ))}
                            </VStack>
                        </VStack>
                    </MotionBox>
                </HStack>
            </Container>
        </Box>
    )
}

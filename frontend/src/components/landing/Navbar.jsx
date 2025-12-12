import { Box, Flex, Button, Text, HStack, Container } from '@chakra-ui/react'
import { SignInButton, SignUpButton } from '@clerk/clerk-react'
import { motion } from 'framer-motion'

const MotionBox = motion.create(Box)

export default function Navbar() {
    return (
        <MotionBox
            as="nav"
            position="fixed"
            top={0}
            left={0}
            right={0}
            zIndex={1000}
            bg="rgba(10, 10, 20, 0.85)"
            backdropFilter="blur(20px)"
            borderBottom="1px solid"
            borderColor="rgba(255, 255, 255, 0.08)"
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
        >
            <Container maxW="1400px" px={{ base: 4, md: 6, lg: 8 }}>
                <Flex
                    py={{ base: 3, md: 4 }}
                    align="center"
                    justify="space-between"
                >
                    {/* Logo */}
                    <HStack gap={3} cursor="pointer">
                        <Box
                            w={{ base: 9, md: 10 }}
                            h={{ base: 9, md: 10 }}
                            bg="linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
                            borderRadius="xl"
                            display="flex"
                            alignItems="center"
                            justifyContent="center"
                            boxShadow="0 4px 20px rgba(102, 126, 234, 0.4)"
                        >
                            <Text fontSize={{ base: 'lg', md: 'xl' }} fontWeight="bold" color="white">
                                ▶
                            </Text>
                        </Box>
                        <Text
                            fontSize={{ base: 'lg', md: 'xl' }}
                            fontWeight="bold"
                            bgGradient="to-r"
                            gradientFrom="gray.100"
                            gradientTo="gray.300"
                            bgClip="text"
                            display={{ base: 'none', sm: 'block' }}
                        >
                            HD Player
                        </Text>
                    </HStack>

                    {/* Auth Buttons */}
                    <HStack gap={{ base: 2, md: 3 }}>
                        <SignInButton mode="modal">
                            <Button
                                variant="ghost"
                                color="whiteAlpha.900"
                                _hover={{ bg: 'whiteAlpha.100', transform: 'translateY(-1px)' }}
                                transition="all 0.2s"
                                size={{ base: 'sm', md: 'md' }}
                                fontWeight="medium"
                            >
                                Sign In
                            </Button>
                        </SignInButton>
                        <SignUpButton mode="modal">
                            <Button
                                bg="linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
                                color="white"
                                _hover={{
                                    opacity: 0.9,
                                    transform: 'translateY(-2px)',
                                    boxShadow: '0 8px 25px rgba(102, 126, 234, 0.5)'
                                }}
                                transition="all 0.3s"
                                size={{ base: 'sm', md: 'md' }}
                                px={{ base: 4, md: 6 }}
                                fontWeight="medium"
                                boxShadow="0 4px 15px rgba(102, 126, 234, 0.3)"
                            >
                                Get Started
                            </Button>
                        </SignUpButton>
                    </HStack>
                </Flex>
            </Container>
        </MotionBox>
    )
}

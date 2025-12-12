import { Box, Container, Text, HStack, VStack, Link } from '@chakra-ui/react'

export default function Footer() {
    const currentYear = new Date().getFullYear()

    return (
        <Box
            py={{ base: 10, md: 14 }}
            bg="#0a0a14"
            borderTop="1px solid"
            borderColor="whiteAlpha.100"
        >
            <Container maxW="1200px" px={{ base: 4, md: 6, lg: 8 }}>
                <VStack gap={{ base: 6, md: 8 }}>
                    {/* Logo */}
                    <HStack gap={3}>
                        <Box
                            w={8}
                            h={8}
                            bg="linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
                            borderRadius="lg"
                            display="flex"
                            alignItems="center"
                            justifyContent="center"
                        >
                            <Text fontSize="sm" fontWeight="bold" color="white">
                                ▶
                            </Text>
                        </Box>
                        <Text fontSize="lg" fontWeight="bold" color="white">
                            HD Player
                        </Text>
                    </HStack>

                    {/* Links */}
                    <HStack
                        gap={{ base: 4, md: 8 }}
                        flexWrap="wrap"
                        justify="center"
                    >
                        {['Features', 'About', 'Privacy', 'Terms'].map((link) => (
                            <Link
                                key={link}
                                href="#"
                                color="whiteAlpha.500"
                                _hover={{ color: 'whiteAlpha.900' }}
                                fontSize="sm"
                                fontWeight="medium"
                                transition="color 0.2s"
                            >
                                {link}
                            </Link>
                        ))}
                    </HStack>

                    {/* Copyright */}
                    <Text
                        color="whiteAlpha.400"
                        fontSize={{ base: 'xs', md: 'sm' }}
                        textAlign="center"
                    >
                        © {currentYear} HD Player. All rights reserved. Built with React & Chakra UI.
                    </Text>
                </VStack>
            </Container>
        </Box>
    )
}

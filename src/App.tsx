import { Button, Box, Heading, Stack } from "@chakra-ui/react"
export default function Page() {
  return (
    <Box p="8">
      <Heading mb="4">Themed UI</Heading>
      <Stack direction="row" gap="4">
        <Button colorPalette="brand" rounded="md">Brand Solid</Button>
        <Button colorPalette="brand" variant="outline" rounded="md">Brand Outline</Button>
        <Button colorPalette="blue" rounded="md">Built-in Blue</Button>
      </Stack>
    </Box>
  )
}

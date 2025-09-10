import {
    reactExtension,
    BlockStack,
    InlineStack,
    Text,
    Image,
    Heading,
  } from '@shopify/ui-extensions-react/checkout';
  
  // 1. Choose an extension target
  export default reactExtension(
    'purchase.checkout.contact.render-after',
    () => <Extension />,
  );
  
  function Extension() {
    // 2. Shipping instructions data
    const options = [
      {
        key: 'leave_doorstep',
        label: 'Leave at doorstep',
        icon: 'https://cdn.shopify.com/s/files/1/0943/9068/1900/files/s1_a63393fe-dd85-4b0b-8f79-fce9e9cea8b0.png?v=1757419333',
      },
      {
        key: 'ring_bell_once',
        label: 'Shipping Guarantee',
        icon: 'https://cdn.shopify.com/s/files/1/0943/9068/1900/files/s3_4b1b00fb-9dc2-4538-b646-74b20f2877d5.jpg?v=1757419333',
      },
      {
        key: 'leave_with_neighbor',
        label: 'Safe & Secure',
        icon: 'https://cdn.shopify.com/s/files/1/0943/9068/1900/files/s2_96a1c2b9-244d-4bf1-9fee-1db926da3714.jpg?v=1757419333',
      },
      {
        key: 'leave_with_neighbor',
        label: 'Eco Friendly',
        icon: 'https://cdn.shopify.com/s/files/1/0943/9068/1900/files/s4_d4660339-2d10-40ca-be48-432916c2699e.png?v=1757419332',
      },
    ];
  
    // 3. Render UI
    return (
    <>
      <BlockStack spacing="loose" alignment="center">
        {/* Heading */}
        <Heading>
            Delivery Instructions
        </Heading>
  
        {/* Icons with checkboxes */}
        <InlineStack spacing="loose" alignment="center">
        {options.map((option, index) => (
            <BlockStack
            key={index}
            spacing="extraTight"
            alignment="center"
            inlineAlignment="center"
            >
            <Image
                source={option.icon}
                width={48}
                height={48}
                alt={option.label}
            />
            <Text>{option.label}</Text>
            </BlockStack>
        ))}
        </InlineStack>
      </BlockStack>
      </>
    );
  }  
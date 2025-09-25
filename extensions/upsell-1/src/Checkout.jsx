import { useEffect, useState } from 'react';
import {
  reactExtension,
  useApi,
  Text,
  Image,
  BlockStack,
  InlineLayout,
  Button,
  BlockSpacer,
  useCartLines,
  useApplyCartLinesChange,
  Divider,
  Heading
} from "@shopify/ui-extensions-react/checkout";

// Extension Target
export default reactExtension("purchase.checkout.cart-line-list.render-after", () => (
  <Extension />
));

// 👇 Multiple Variant IDs
const variantIds = [
  "gid://shopify/ProductVariant/51909772345644",
  "gid://shopify/ProductVariant/51825367187756",
  "gid://shopify/ProductVariant/51825367351596"
];

function Extension() {
  const { query } = useApi();
  const [variantsData, setVariantsData] = useState([]);
  const cartLines = useCartLines();
  const applyCartLinesChange = useApplyCartLinesChange();

  // Fetch multiple variants data
  useEffect(() => {
    async function getVariantsData() {
      try {
        const queries = variantIds.map(
          (id, index) => `
            v${index}: node(id: "${id}") {
              ... on ProductVariant {
                id
                title
                price {
                  amount
                  currencyCode
                }
                image {
                  url
                  altText
                }
                product {
                  title
                  featuredImage {
                    url
                    altText
                  }
                }
              }
            }
          `
        ).join("\n");

        const queryResult = await query(`{ ${queries} }`);

        if (queryResult.data) {
          const variants = Object.values(queryResult.data);
          setVariantsData(variants);
        }
      } catch (error) {
        console.error("Error fetching variants:", error);
      }
    }

    getVariantsData();
  }, [query]);

  // Handle add/remove
  const handleAddToCart = (variantId) => {
    const cartLine = cartLines.find(line => line.merchandise.id === variantId);

    if (!cartLine) {
      applyCartLinesChange({
        type: "addCartLine",
        quantity: 1,
        merchandiseId: variantId,
      });
    } else {
      applyCartLinesChange({
        type: "removeCartLine",
        id: cartLine.id,
        quantity: 1,
      });
    }
  };

  if (variantsData.length === 0) {
    return <Text>Loading variants...</Text>;
  }

  return (
    <>
      <Divider />
      <BlockSpacer spacing="base" />
      <Heading>
        { "You may also like".toUpperCase() }
      </Heading>
      <BlockSpacer spacing="base" />
      
      <BlockStack spacing="loose">
        {variantsData.map((variant) => {
          const imageUrl = variant.image?.url || variant.product.featuredImage?.url;
          const imageAlt = variant.image?.altText || variant.product.featuredImage?.altText;

          const isInCart = cartLines.some(line => line.merchandise.id === variant.id);

          return (
            <InlineLayout
              key={variant.id}
              spacing="tight"
              columns={["20%", "60%", "20%"]}
              blockAlignment="center"
            >
              <Image
                border="base"
                cornerRadius="base"
                borderWidth="base"
                width={80}
                height={80}
                source={imageUrl}
                accessibilityDescription={imageAlt}
              />

              <BlockStack spacing="tight">
                <Text>{variant.product.title}</Text>
                <Text>{variant.title}</Text>
                <Text>
                  {parseFloat(variant.price.amount).toFixed(2)} {variant.price.currencyCode}
                </Text>
              </BlockStack>

              <Button 
                tone={isInCart ? "critical" : "primary"} 
                onPress={() => handleAddToCart(variant.id)}
              >
                <Text>{isInCart ? "Remove" : "Add"}</Text>
              </Button>
            </InlineLayout>
          );
        })}
      </BlockStack>
    </>
  );
}


// import { useEffect, useState } from 'react';
// import {
//   reactExtension,
//   useApi,
//   Text,
//   Image,
//   BlockStack,
//   InlineLayout,
//   Button,
//   BlockSpacer,
//   useCartLines,
//   useApplyCartLinesChange,
//   Divider,
//   Heading
// } from "@shopify/ui-extensions-react/checkout";

// // 1. Choose an extension target
// export default reactExtension("purchase.checkout.cart-line-list.render-after", () => (
//   <Extension />
// ));

// const variantId = "gid://shopify/ProductVariant/51909772345644";

// function Extension() {
//   const { query } = useApi();
//   const [variantData, setVariant] = useState(null);
//   const cartLines = useCartLines();
//   const applyCartLinesChange = useApplyCartLinesChange();

//   // Fetch variant data
//   useEffect(() => {
//     async function getVariantData() {
//       try {
//         const queryResult = await query(`{
//           node(id: "${variantId}") {
//             ... on ProductVariant {
//               title
//               price {
//                 amount
//                 currencyCode
//               }
//               image {
//                 url
//                 altText
//               }
//               product {
//                 title
//                 featuredImage {
//                   url
//                   altText
//                 }
//               }
//             }
//           }
//         }`);

//         if (queryResult.data) {
//           setVariant(queryResult.data.node);
//         }
//       } catch (error) {
//         console.error("Error fetching variant data:", error);
//       }
//     }

//     getVariantData();
//   }, [query]);

//   // Check if the product is already in the cart
//   const isInCart = cartLines.some(line => line.merchandise.id === variantId);

//   // Handle add/remove
//   const handleAddToCart = () => {
//     const cartLine = cartLines.find(line => line.merchandise.id === variantId);

//     if (!cartLine) {
//       applyCartLinesChange({
//         type: "addCartLine",
//         quantity: 1,
//         merchandiseId: variantId,
//       });
//     } else {
//       applyCartLinesChange({
//         type: "removeCartLine",
//         id: cartLine.id,
//         quantity: 1,
//       });
//     }
//   };

//   if (!variantData) {
//     return <Text>Loading variant...</Text>;
//   }

//   const imageUrl = variantData.image?.url || variantData.product.featuredImage?.url;
//   const imageAlt = variantData.image?.altText || variantData.product.featuredImage?.altText;

//   return (
//     <>
//       <Divider />
//       <BlockSpacer spacing="base" />
//       <Heading>
//         { "You may also like".toUpperCase() }
//       </Heading>
//       <BlockSpacer spacing="base" />
//       <BlockStack>
//         <InlineLayout
//           spacing="tight"
//           columns={["20%", "60%", "20%"]}
//           blockAlignment="center"
//         >
//           <Image
//             border="base"
//             cornerRadius="base"
//             borderWidth="base"
//             width={80}  
//             height={80} 
//             source={imageUrl}
//             accessibilityDescription={imageAlt}
//           />

//           <BlockStack spacing="tight">
//             <Text>{variantData.product.title}</Text>
//             <Text>{variantData.title}</Text>
//             <Text>
//               {parseFloat(variantData.price.amount).toFixed(2)} {variantData.price.currencyCode}
//             </Text>
//           </BlockStack>

//           <Button tone={isInCart ? "critical" : "primary"} onPress={handleAddToCart}>
//             <Text>{isInCart ? "Remove" : "Add"}</Text>
//           </Button>
//         </InlineLayout>
//       </BlockStack>
//     </>
//   );
// }
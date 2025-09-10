import {
    reactExtension,
    PaymentIcon,
    View,
    BlockStack,
    InlineStack,
  } from '@shopify/ui-extensions-react/checkout';
  
  export default reactExtension(
    'purchase.checkout.payment-method-list.render-before',
    () => <Extension />,
  );
  
  function Extension() {
    return (
        <InlineStack spacing="loose" alignment="center">
                <BlockStack
                spacing="extraTight"
                alignment="center"
                >
                    <PaymentIcon name="shop-pay" />
                </BlockStack>
                <BlockStack
                spacing="extraTight"
                alignment="center"
                >
                    <PaymentIcon name="afterpay" />
                </BlockStack>
                <BlockStack
                spacing="extraTight"
                alignment="center"
                >
                    <PaymentIcon name="master" />
                </BlockStack>
                <BlockStack
                spacing="extraTight"
                alignment="center"
                >
                    <PaymentIcon name="paytm" />
                </BlockStack>
                <BlockStack
                spacing="extraTight"
                alignment="center"
                >
                    <PaymentIcon name="upi" />
                </BlockStack>
                <BlockStack
                spacing="extraTight"
                alignment="center"
                >
                    <PaymentIcon name="zapper" />
                </BlockStack>
        </InlineStack>
    );
  }
  
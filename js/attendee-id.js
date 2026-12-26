document.addEventListener('DOMContentLoaded', function() {
    const attendeeID = localStorage.getItem('attendeeID') || 'Not Set';
    const placeholders = document.querySelectorAll('.attendee-id-placeholder');

    placeholders.forEach(function(placeholder) {
        placeholder.textContent = attendeeID;
    });

    // Personalize the Data Set JSON example with the attendee's dialed number
    // and queue name while keeping the displayed JSON copyable and valid.
    const dialedNumber = localStorage.getItem('attendeeDialedNumber');
    document.querySelectorAll('pre code').forEach(function(codeBlock) {
        codeBlock.textContent = codeBlock.textContent
            .replaceAll('__ATTENDEE_ID__', attendeeID)
            .replaceAll('__ATTENDEE_DNIS__', dialedNumber || 'Your_Dialed_Number')
            .replaceAll('__ATTENDEE_QUEUE__', `${attendeeID}_Queue`);
    });
    document.querySelectorAll('.copy-static[data-copy-text]').forEach(function(copyButton) {
        copyButton.dataset.copyText = copyButton.dataset.copyText
            .replaceAll('__ATTENDEE_ID__', attendeeID)
            .replaceAll('__ATTENDEE_DNIS__', dialedNumber || 'Your_Dialed_Number')
            .replaceAll('__ATTENDEE_QUEUE__', `${attendeeID}_Queue`);
    });

    // Replace placeholders in rendered Markdown text, including inline code.
    const textWalker = document.createTreeWalker(
        document.querySelector('.md-content__inner') || document.body,
        NodeFilter.SHOW_TEXT
    );
    let textNode;
    while ((textNode = textWalker.nextNode())) {
        textNode.textContent = textNode.textContent
            .replaceAll('__ATTENDEE_ID__', attendeeID)
            .replaceAll('__ATTENDEE_DNIS__', dialedNumber || 'Your_Dialed_Number')
            .replaceAll('__ATTENDEE_QUEUE__', `${attendeeID}_Queue`);
    }

    function displayCopyableCredential(valueId, containerSelector, storageKey, label) {
        const valueElement = document.getElementById(valueId);
        const container = document.querySelector(containerSelector);
        const value = localStorage.getItem(storageKey);

        if (valueElement && value) {
            valueElement.textContent = value;
        }

        if (container && value) {
            container.addEventListener('click', function() {
                navigator.clipboard.writeText(value).then(() => {
                    console.log(`${label} copied to clipboard`);
                }).catch(err => {
                    console.error(`Could not copy ${label.toLowerCase()}: `, err);
                });
            });
        }
    }

    displayCopyableCredential('attendee-password', '.attendee-password-container', 'attendeePassword', 'Password');
    displayCopyableCredential('attendee-dn', '.attendee-dn-container', 'attendeeDialedNumber', 'Dialed number');
});

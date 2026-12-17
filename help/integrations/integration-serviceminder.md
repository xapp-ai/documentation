---
title: ServiceMinder
sidebar_label: ServiceMinder
---

You can send your leads and booking requests to your ServiceMinder account.

# Connecting XAPP & ServiceMinder

## Generate an API Key

To connect XAPP to ServiceMinder, you will first need to create an API key within your ServiceMinder Account. ServiceMinder does a great job making it easy and straightforward.

1. Click "Control Panel" on the bottom left hand side menu within ServiceMinder

<div className="centered-image-container">
<img src="/img/integrations/serviceminder/serviceminder-control-panel.png" alt="Properties of Undefined"/>
</div>

2. Click "API Keys"

<div className="centered-image-container">
<img src="/img/integrations/serviceminder/serviceminder-api-keys.png" alt="Properties of Undefined"/>
</div>

3. Click "Add" in the top row on the left

<div className="centered-image-container">
<img src="/img/integrations/serviceminder/serviceminder-add-key.png" alt="Properties of Undefined"/>
</div>

4. Create API Key, copy the Key after you click "Save" at the bottom

<div className="centered-image-container">
<img src="/img/integrations/serviceminder/serviceminder-create-api-key.png" alt="Properties of Undefined"/>
</div>

5. Within Studio, go to the "Integrations" tab then select "ServiceMinder"

<div className="centered-image-container">
<img src="/img/integrations/serviceminder/serviceminder-add-integration.png" alt="Properties of Undefined"/>
</div>

6. Paste your API key from the previous steps and click "Connect"

<div className="centered-image-container">
<img src="/img/integrations/serviceminder/serviceminder-paste-key.png" alt="Properties of Undefined"/>
</div>

7. Send a test lead, you should see the lead appear under contacts.

## See and change your current settings

When ServiceMinder is connected, its row on the **Integrations** tab lists the saved settings: the default job type and whether live calendar & booking is on. The API key is shown only by its last four characters, for example `****1234`.

To replace the key, click **Settings** on the ServiceMinder row, paste the new key and click **Connect**. Leave the key field empty to keep the saved one: the default job type and live calendar setting stay as they are.

The saved settings are shown only to people who can edit the app.

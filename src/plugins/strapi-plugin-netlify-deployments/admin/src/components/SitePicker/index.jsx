import React, { useEffect, useState } from 'react';
import getSites from "../../utils/getSites";
import getDefaultSite from "../../utils/getDefaultSite";
import { SingleSelect, SingleSelectOption } from '@strapi/design-system';
import getTranslation from '../../utils/getTranslation';

const SitePicker = ({ handleSiteSelect }) => {
  const [sites, setSites] = useState([]);
  const [selectedId, setSelectedId] = useState('');

  useEffect(() => {
    getSites().then((sites) => setSites(sites));
    getDefaultSite().then(site => { setSelectedId(site.id) });
  }, []);

  if (sites.length === 1) return null;
  if (!selectedId) return null;

  const handleClick = (value) => {
    if (value === selectedId) return;

    setSelectedId(value)
    const selectedSite = sites.find(site => site.id == value)
    handleSiteSelect(selectedSite)
  };

  return (
    <SingleSelect
      size="S"
      aria-label={getTranslation('actions.select-site')}
      value={selectedId}
      onChange={handleClick}
    >
      {sites.map((site) => (
        <SingleSelectOption key={site.id} value={site.id}>
          {site.name}
        </SingleSelectOption>
      ))}
    </SingleSelect>
  );
};

export default SitePicker;

import {
  DSActionButton,
  DSActionLink,
  DSHeading,
  DSLink,
  DSPopover,
} from '@stihl-design-system/components';
import { useState } from 'react';
import styles from './Account.module.scss';

export const Account = ({
  popoverOpenOnInit = false,
}: {
  popoverOpenOnInit?: boolean;
}) => {
  const [isAccountPopoverOpen, setIsAccountPopoverOpen] =
    useState(popoverOpenOnInit);

  return (
    <DSPopover
      placement='bottom-end'
      showArrow={false}
      isOpen={isAccountPopoverOpen}
      onOpenChange={setIsAccountPopoverOpen}
    >
      <DSPopover.Anchor
        onClick={() => setIsAccountPopoverOpen(!isAccountPopoverOpen)}
      >
        <DSActionButton
          // The initials are the visible label of this button. To comply with WCAG 2.5.3 "Label in Name",
          // the accessible name must contain the visible text, ideally at the beginning. Only hiding the
          // initials via aria-hidden="true" is not enough: voice control users can still see them and
          // would say "click MM". Therefore the aria-label starts with the initials, followed by the purpose.
          aria={{ 'aria-label': 'MM, account menu' }}
          className={styles.avatarButton}
        >
          <div className={styles.avatar}>MM</div>

          {/* If there is an avatar image, use an image tag to display it instead of the avatar placeholder.
            In this case the button has no visible text, so a descriptive aria-label like "Account menu" is sufficient. */}
          {/* <img src='path/to/avatar.jpg' alt='' className={styles.avatar} /> */}
        </DSActionButton>
      </DSPopover.Anchor>
      <DSPopover.Content>
        <div className={styles.account}>
          <div className={styles.accountLeft}>
            <DSHeading
              size='medium'
              id='account-name'
              className={styles.accountName}
            >
              Max Mustermann
            </DSHeading>
            <DSLink href='#' variant='highlight'>
              Konto verwalten
            </DSLink>
          </div>
          <div>
            {/* The full name is displayed right next to the avatar, so the initials are purely decorative here
              and can be hidden from screen readers via aria-hidden="true". */}
            <div className={styles.avatar} aria-hidden='true'>
              MM
            </div>

            {/* If there is an avatar image, use an image tag to display it instead of the avatar placeholder. */}
            {/* <img src='path/to/avatar.jpg' alt='' className={styles.avatar} /> */}
          </div>
        </div>
        <div className={styles.horizontalDivider} />
        <h2 id='imow-account' className={styles.listHeading}>
          iMOW® Account
        </h2>
        <ul aria-labelledby='imow-account' className={styles.list}>
          <li>
            <DSActionLink href='#' iconName='note-check' stretched={true}>
              Rechtliche Unterlagen
            </DSActionLink>
          </li>
          <li>
            <DSActionLink href='#' iconName='security' stretched={true}>
              Cookies verwalten
            </DSActionLink>
          </li>
        </ul>
        <div className={styles.horizontalDivider} />
        <h2 id='stihl-account' className={styles.listHeading}>
          STIHL Account
        </h2>
        <ul aria-labelledby='stihl-account' className={styles.list}>
          <li>
            <DSActionLink href='#' stretched={true} iconName='security'>
              Sicherheit & Passwort
            </DSActionLink>
          </li>
          <li>
            <DSActionLink href='#' iconName='note-check' stretched={true}>
              Nutzungsbedingungen
            </DSActionLink>
          </li>
          <li>
            <DSActionLink href='#' iconName='pin' stretched={true}>
              STIHL Fachhandel
            </DSActionLink>
          </li>
        </ul>
        <div className={styles.horizontalDivider} />
        <div className={styles.version}>App-Version: 1.80.2</div>
        <div className={styles.horizontalDivider} />
        <DSActionLink href='#' iconName='exit' stretched={true} weight='bold'>
          Sign out
        </DSActionLink>
      </DSPopover.Content>
    </DSPopover>
  );
};
